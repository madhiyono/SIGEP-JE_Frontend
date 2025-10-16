"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createKematian } from "@/lib/mutate-actions";
import { toast } from "sonner";

import { Plus } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
import { ScrollArea } from "@/components/ui/scroll-area";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const ACCEPTED_FILE_TYPES = ["application/pdf"];

const formSchema = z.object({
  datetime_kematian: z.string().min(1, { message: "Field Wajib Diisi!" }),
  lokasi_ibadah: z.string().min(1, { message: "Field Wajib Diisi!" }),
  id_user: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_pelapor: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_user_pendeta: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  surat_kematian: z
    .instanceof(FileList)
    .refine((file) => {
      return file?.length >= 1;
    }, "Field Wajib Diupload!")
    .refine((file) => {
      return !file || file?.[0]?.size <= MAX_UPLOAD_SIZE;
    }, "Ukuran File Harus Dibawah 3MB")
    .refine((file) => {
      return ACCEPTED_FILE_TYPES.includes(file?.[0]?.type);
    }, "Tipe File Harus PDF"),
});

export default function KematianCreate({ users, pendeta }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      datetime_kematian: "",
      lokasi_ibadah: "",
      id_user: "",
      id_user_pelapor: "",
      id_user_pendeta: "",
      surat_kematian: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);
    const formData = new FormData();
    formData.append("file", values.surat_kematian[0]);
    formData.append("jenis_file", "Kematian");

    const upload = await fetch(
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const uploadResponse = await upload.json();
    const surat = `kematian/${uploadResponse.fileName}`;

    const responses = await createKematian(
      new Date(values.datetime_kematian).toISOString(),
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${surat}`,
      values.lokasi_ibadah,
      values.id_user,
      values.id_user_pelapor,
      values.id_user_pendeta
    );

    if (responses.status) {
      toast.success("Tambah Data Berhasil");
      form.reset();
      setOpen(false);
    } else {
      toast.error("Tambah Data Gagal");
    }

    setLoading(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="xl:ml-auto mt-4 xl:mt-0 h-8 flex"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tambah Data
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Tambah Data Jemaat Meninggal Dunia</SheetTitle>
          <SheetDescription>
            Tambahkan data jemaat meninggal dunia disini. Klik simpan ketika
            sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[75vh]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="datetime_kematian"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Waktu Kematian</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lokasi_ibadah"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lokasi Ibadah</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Lorem ipsum dolor sit amet."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="id_user"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jemaat yang Meninggal Dunia</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih User" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <ScrollArea>
                          {users.map((user) => (
                            <SelectItem key={user.id_user} value={user.id_user}>
                              {user.nama_lengkap}
                            </SelectItem>
                          ))}
                        </ScrollArea>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="id_user_pelapor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jemaat yang Melaporkan</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih User" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <ScrollArea>
                          {users.map((user) => (
                            <SelectItem key={user.id_user} value={user.id_user}>
                              {user.nama_lengkap}
                            </SelectItem>
                          ))}
                        </ScrollArea>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="id_user_pendeta"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pendeta yang melayani</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih User" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {pendeta.map((user) => (
                          <SelectItem key={user.id_user} value={user.id_user}>
                            {user.nama_lengkap}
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
                name="surat_kematian"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Surat Pernyataan Meninggal Dunia</FormLabel>
                    <FormControl>
                      <Input
                        {...form.register("surat_kematian")}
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
                <div className="flex justify-center">
                  <HashLoader color="#b45309" size={50} />
                </div>
              ) : (
                <Button type="submit" className="w-full">
                  Simpan
                </Button>
              )}
            </form>
          </Form>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
