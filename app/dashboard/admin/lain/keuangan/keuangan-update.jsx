"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { deleteFile, updateKeuangan } from "@/lib/mutate-actions";
import { toast } from "sonner";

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
import { Textarea } from "@/components/ui/textarea";
import { HashLoader } from "react-spinners";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

const formSchema = z.object({
  jenis: z.string().min(1, { message: "Field Wajib Diisi!" }),
  sumber: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  keterangan: z.string().min(1, { message: "Field Wajib Diisi!" }),
  nilai: z.coerce
    .number()
    .int()
    .gte(1, "Angka Kurang dari 1")
    .lte(2000000000, "Angka Lebih dari 2.000.000.000"),
  bukti: z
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

export default function KeuanganUpdate({ data }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    values: {
      jenis: data?.jenis,
      sumber: data?.sumber,
      keterangan: data?.keterangan,
      nilai: Number(data?.nilai),
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    let responses;
    if (values.bukti.length !== 0) {
      await deleteFile("Keuangan", data?.bukti);

      const formData = new FormData();
      formData.append("file", values.bukti[0]);
      formData.append("jenis_file", "Keuangan");

      const upload = await fetch(
        `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadResponse = await upload.json();

      const gambar = `keuangan/${uploadResponse.fileName}`;

      responses = await updateKeuangan(
        data?.id_keuangan,
        values.jenis,
        values.sumber,
        values.keterangan,
        values.nilai,
        `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${gambar}`
      );
    } else {
      responses = await updatePost(
        data?.id_keuangan,
        values.jenis,
        values.sumber,
        values.keterangan,
        values.nilai
      );
    }

    if (responses.status) {
      toast.success("Ubah Data Berhasil");
      setOpen(false);
    } else {
      toast.error("Ubah Data Gagal");
    }

    setLoading(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors w-full hover:bg-muted">
        Ubah
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Ubah Data Keuangan</SheetTitle>
          <SheetDescription>
            Ubah data keuangan disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[80vh]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="jenis"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jenis Keuangan</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih Jenis Keuangan" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Pemasukkan">Pemasukkan</SelectItem>
                        <SelectItem value="Pengeluaran">Pengeluaran</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sumber Keuangan</FormLabel>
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
                name="keterangan"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keterangan</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores laudantium, officia rem vero voluptas deleniti!"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nilai"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nilai</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        max="2000000000"
                        step="1"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div>
                <Image
                  src={data.bukti}
                  alt="Bukti Transaksi"
                  height={72}
                  width={72}
                />
                <span className="text-sm text-muted-foreground">
                  {data.bukti.split("/")[5]}
                </span>
              </div>
              <FormField
                control={form.control}
                name="bukti"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bukti Transaksi</FormLabel>
                    <FormControl>
                      <Input
                        {...form.register("bukti")}
                        type="file"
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
                <Button type="submit" className="w-full mb-4">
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
