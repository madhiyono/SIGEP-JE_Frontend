"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPenyerahanAnak } from "@/lib/mutate-actions";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
const IMG_ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];
const PDF_ACCEPTED_FILE_TYPES = ["application/pdf"];

const formSchema = z.object({
  nama_lengkap: z.string().min(1, { message: "Field Wajib Diisi!" }),
  jenis_kelamin: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  tempat_lahir: z.string().min(1, { message: "Field Wajib Diisi!" }),
  tanggal_lahir: z.string().min(1, { message: "Field Wajib Diisi!" }),
  id_user_ayah: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_ibu: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  pas_foto_anak: z
    .instanceof(FileList)
    .refine((file) => {
      return file?.length >= 1;
    }, "Field Wajib Diupload!")
    .refine((file) => {
      return !file || file?.[0]?.size <= MAX_UPLOAD_SIZE;
    }, "Ukuran File Harus Dibawah 3MB")
    .refine((file) => {
      return IMG_ACCEPTED_FILE_TYPES.includes(file?.[0]?.type);
    }, "Tipe File Harus PNG atau JPG"),
  akta_kelahiran_anak: z
    .instanceof(FileList)
    .refine((file) => {
      return file?.length >= 1;
    }, "Field Wajib Diupload!")
    .refine((file) => {
      return !file || file?.[0]?.size <= MAX_UPLOAD_SIZE;
    }, "Ukuran File Harus Dibawah 3MB")
    .refine((file) => {
      return PDF_ACCEPTED_FILE_TYPES.includes(file?.[0]?.type);
    }, "Tipe File Harus PDF"),
});

export default function FormPenyerahanAnak({ users, self }) {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nama_lengkap: "",
      jenis_kelamin: "",
      tempat_lahir: "",
      tanggal_lahir: "",
      pas_foto_anak: "",
      akta_kelahiran_anak: "",
      id_user_ayah: self[0].jenis_kelamin === "Pria" ? self[0].id_user : "",
      id_user_ibu: self[0].jenis_kelamin === "Wanita" ? self[0].id_user : "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);
    const formDataPasFoto = new FormData();
    formDataPasFoto.append("file", values.pas_foto_anak[0]);
    formDataPasFoto.append("jenis_file", "PenyerahanAnak-PasFoto");

    const formDataAktaLahir = new FormData();
    formDataAktaLahir.append("file", values.akta_kelahiran_anak[0]);
    formDataAktaLahir.append("jenis_file", "PenyerahanAnak-AktaLahir");

    const uploadPasFoto = await fetch(
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
      {
        method: "POST",
        body: formDataPasFoto,
      }
    );

    const uploadAktaLahir = await fetch(
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
      {
        method: "POST",
        body: formDataAktaLahir,
      }
    );

    const uploadPasFotoResponse = await uploadPasFoto.json();
    const uploadAktaLahirResponse = await uploadAktaLahir.json();
    const pasFoto = `penyerahan-anak/${uploadPasFotoResponse.fileName}`;
    const aktaLahir = `penyerahan-anak/${uploadAktaLahirResponse.fileName}`;

    const responses = await createPenyerahanAnak(
      values.nama_lengkap,
      values.jenis_kelamin,
      values.tempat_lahir,
      new Date(values.tanggal_lahir).toISOString(),
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${pasFoto}`,
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${aktaLahir}`,
      values.id_user_ayah,
      values.id_user_ibu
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
              <FormLabel>Nama Lengkap Anak</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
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
              <FormLabel>Jenis Kelamin Anak</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Jenis Kelamin" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Pria">Laki-laki</SelectItem>
                  <SelectItem value="Wanita">Perempuan</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tempat_lahir"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tempat Lahir Anak</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tanggal_lahir"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tanggal Lahir Anak</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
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
              {self[0].jenis_kelamin === "Pria" ? (
                <FormControl>
                  <Input
                    value={self[0].nama_lengkap}
                    placeholder="Lorem ipsum dolor sit amet."
                    disabled
                  />
                </FormControl>
              ) : (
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
              )}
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
              {self[0].jenis_kelamin === "Wanita" ? (
                <FormControl>
                  <Input
                    value={self[0].nama_lengkap}
                    placeholder="Lorem ipsum dolor sit amet."
                    disabled
                  />
                </FormControl>
              ) : (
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
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="pas_foto_anak"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pas Foto Anak</FormLabel>
              <FormControl>
                <Input
                  {...form.register("pas_foto_anak")}
                  type="file"
                  accept="image/png, image/jpg"
                  placeholder="Upload file."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="akta_kelahiran_anak"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Akta Kelahiran Anak</FormLabel>
              <FormControl>
                <Input
                  {...form.register("akta_kelahiran_anak")}
                  type="file"
                  accept=".pdf"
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
