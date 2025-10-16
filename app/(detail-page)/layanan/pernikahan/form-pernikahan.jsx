"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPernikahan } from "@/lib/mutate-actions";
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

const formSchema = z.object({
  id_user_pria: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_wanita: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_ayah_pria: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_ibu_pria: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_ayah_wanita: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_ibu_wanita: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  nama_saksi_a: z.string().min(1, { message: "Field Wajib Diisi!" }),
  tempat_lahir_saksi_a: z.string().min(1, { message: "Field Wajib Diisi!" }),
  tanggal_lahir_saksi_a: z.string().min(1, { message: "Field Wajib Diisi!" }),
  gereja_saksi_a: z.string().min(1, { message: "Field Wajib Diisi!" }),
  nama_saksi_b: z.string().min(1, { message: "Field Wajib Diisi!" }),
  tempat_lahir_saksi_b: z.string().min(1, { message: "Field Wajib Diisi!" }),
  tanggal_lahir_saksi_b: z.string().min(1, { message: "Field Wajib Diisi!" }),
  gereja_saksi_b: z.string().min(1, { message: "Field Wajib Diisi!" }),
  id_pekerjaan_saksi_a: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_pekerjaan_saksi_b: z.string().min(1, { message: "Field Wajib Dipilih!" }),
});

export default function FormPernikahan({ users, self, pekerjaan }) {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id_user_pria: self[0].jenis_kelamin === "Pria" ? self[0].id_user : "",
      id_user_wanita: self[0].jenis_kelamin === "Wanita" ? self[0].id_user : "",
      id_user_ayah_pria: "",
      id_user_ibu_pria: "",
      id_user_ayah_wanita: "",
      id_user_ibu_wanita: "",
      nama_saksi_a: "",
      tempat_lahir_saksi_a: "",
      tanggal_lahir_saksi_a: "",
      gereja_saksi_a: "",
      nama_saksi_b: "",
      tempat_lahir_saksi_b: "",
      tanggal_lahir_saksi_b: "",
      gereja_saksi_b: "",
      id_pekerjaan_saksi_a: "",
      id_pekerjaan_saksi_b: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await createPernikahan(
      values.id_user_pria,
      values.id_user_wanita,
      values.id_user_ayah_pria,
      values.id_user_ibu_pria,
      values.id_user_ayah_wanita,
      values.id_user_ibu_wanita,
      values.nama_saksi_a,
      values.tempat_lahir_saksi_a,
      new Date(values.tanggal_lahir_saksi_a).toISOString(),
      values.gereja_saksi_a,
      values.nama_saksi_b,
      values.tempat_lahir_saksi_b,
      new Date(values.tanggal_lahir_saksi_b).toISOString(),
      values.gereja_saksi_b,
      values.id_pekerjaan_saksi_a,
      values.id_pekerjaan_saksi_b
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
          name="id_user_pria"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">Mempelai Pria</FormLabel>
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
                                form.setValue("id_user_pria", user.id_user);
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
          name="id_user_wanita"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">Mempelai Wanita</FormLabel>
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
                                form.setValue("id_user_wanita", user.id_user);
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
          name="id_user_ayah_pria"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">Ayah Mempelai Pria</FormLabel>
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
                              form.setValue("id_user_ayah_pria", user.id_user);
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
          name="id_user_ayah_wanita"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">
                Ayah Mempelai Wanita
              </FormLabel>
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
                              form.setValue(
                                "id_user_ayah_wanita",
                                user.id_user
                              );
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
          name="id_user_ibu_pria"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">Ibu Mempelai Pria</FormLabel>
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
                              form.setValue("id_user_ibu_pria", user.id_user);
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
          name="id_user_ibu_wanita"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="mb-[0.65rem]">
                Ibu Mempelai Wanita
              </FormLabel>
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
                              form.setValue("id_user_ibu_wanita", user.id_user);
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
          name="nama_saksi_a"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Saksi Pertama</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="nama_saksi_b"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Saksi Kedua</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tempat_lahir_saksi_a"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tempat Lahir Saksi Pertama</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tempat_lahir_saksi_b"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tempat Lahir Saksi Kedua</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tanggal_lahir_saksi_a"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tanggal Lahir Saksi Pertama</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tanggal_lahir_saksi_b"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tanggal Lahir Saksi Kedua</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="gereja_saksi_a"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Asal Gereja Saksi Pertama</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="gereja_saksi_b"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Asal Gereja Saksi Kedua</FormLabel>
              <FormControl>
                <Input placeholder="Lorem ipsum dolor sit amet." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="id_pekerjaan_saksi_a"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pekerjaan Saksi Pertama</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Pekerjaan" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {pekerjaan.map((p) => (
                    <SelectItem
                      key={p.id_pekerjaan}
                      value={p.id_pekerjaan.toString()}
                    >
                      {p.nama_pekerjaan}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="id_pekerjaan_saksi_b"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pekerjaan Saksi Kedua</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Pekerjaan" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {pekerjaan.map((p) => (
                    <SelectItem
                      key={p.id_pekerjaan}
                      value={p.id_pekerjaan.toString()}
                    >
                      {p.nama_pekerjaan}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
