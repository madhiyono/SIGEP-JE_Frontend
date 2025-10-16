"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createBaptis } from "@/lib/mutate-actions";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { HashLoader } from "react-spinners";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

const formSchema = z.object({
  id_user_ayah: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_ibu: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  pas_foto: z
    .instanceof(FileList)
    .refine((file) => {
      return file?.length >= 1;
    }, "Field Wajib Diupload!")
    .refine((file) => {
      return !file || file?.[0]?.size <= MAX_UPLOAD_SIZE;
    }, "Ukuran File Harus Dibawah 3MB")
    .refine((file) => {
      return ACCEPTED_FILE_TYPES.includes(file?.[0]?.type);
    }, "Tipe File Harus PNG atau JPG"),
});

export default function FormBaptis({ users, self }) {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nama_lengkap: self[0].nama_lengkap,
      jenis_kelamin: self[0].jenis_kelamin,
      id_user_ayah: "",
      id_user_ibu: "",
      pas_foto: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);
    const formData = new FormData();
    formData.append("file", values.pas_foto[0]);
    formData.append("jenis_file", "Baptis-PasFoto");

    const upload = await fetch(
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const uploadResponse = await upload.json();
    const gambar = `baptis/${uploadResponse.fileName}`;

    const responses = await createBaptis(
      values.id_user_ayah,
      values.id_user_ibu,
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${gambar}`
    );

    if (responses.status) {
      toast.success("Tambah Data Berhasil");
      form.reset();
      if (self.role === "Admin") {
        router.push(`/dashboard/admin`);
      } else {
        router.push(`/dashboard/user/layanan`);
      }
    } else {
      toast.error("Tambah Data Gagal");
    }

    setLoading(false);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <FormField
          control={form.control}
          name="nama_lengkap"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Jemaat</FormLabel>
              <FormControl>
                <Input
                  placeholder="Lorem ipsum dolor sit amet."
                  {...field}
                  disabled
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="jenis_kelamin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jenis Kelamin</FormLabel>
              <FormControl>
                <Input
                  placeholder="Lorem ipsum dolor sit amet."
                  {...field}
                  disabled
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="id_user_ayah"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">Ayah</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value
                        ? users.find((user) => user.id_user === field.value)
                            ?.nama_lengkap
                        : "Pilih Data User"}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                  <Command>
                    <CommandInput placeholder="Cari Data..." />
                    <CommandList>
                      <CommandEmpty>
                        Tidak Ada Data User Ditemukan.
                      </CommandEmpty>
                      <CommandGroup>
                        {users.map((user) => (
                          <CommandItem
                            value={user.nama_lengkap}
                            key={user.id_user}
                            onSelect={() => {
                              form.setValue("id_user_ayah", user.id_user);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                user.id_user === field.value
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            <div>
                              <p>{user.nama_lengkap}</p>
                              <p className="text-xs text-gray-400 italic">
                                {user.email_user}
                              </p>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="id_user_ibu"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">Ibu</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value
                        ? users.find((user) => user.id_user === field.value)
                            ?.nama_lengkap
                        : "Pilih Data User"}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                  <Command>
                    <CommandInput placeholder="Cari Data..." />
                    <CommandList>
                      <CommandEmpty>
                        Tidak Ada Data User Ditemukan.
                      </CommandEmpty>
                      <CommandGroup>
                        {users.map((user) => (
                          <CommandItem
                            value={user.nama_lengkap}
                            key={user.id_user}
                            onSelect={() => {
                              form.setValue("id_user_ibu", user.id_user);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                user.id_user === field.value
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            <div>
                              <p>{user.nama_lengkap}</p>
                              <p className="text-xs text-gray-400 italic">
                                {user.email_user}
                              </p>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="pas_foto"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pas Foto (4x6 Latar Merah)</FormLabel>
              <FormControl>
                <Input
                  {...form.register("pas_foto")}
                  type="file"
                  placeholder="Upload file."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {loading ? (
          <div className="flex justify-center col-span-2">
            <HashLoader color="#b45309" size={50} />
          </div>
        ) : (
          <Button type="submit" className="w-full col-span-2">
            Simpan
          </Button>
        )}
      </form>
    </Form>
  );
}
