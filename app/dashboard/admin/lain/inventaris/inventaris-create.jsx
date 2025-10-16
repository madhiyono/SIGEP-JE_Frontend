"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createInventaris } from "@/lib/mutate-actions";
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
import { Textarea } from "@/components/ui/textarea";
import { HashLoader } from "react-spinners";

const formSchema = z.object({
  nama_barang: z.string().min(1, { message: "Field Wajib Diisi!" }),
  jumlah: z.coerce
    .number()
    .int()
    .gte(1, "Angka Kurang dari 1")
    .lte(10000, "Angka Lebih dari 10.000"),
  lokasi: z.string().min(1, { message: "Field Wajib Diisi!" }),
  keterangan: z.string().min(1, { message: "Field Wajib Diisi!" }),
});

export default function InventarisCreate() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nama_barang: "",
      jumlah: 0,
      lokasi: "",
      keterangan: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await createInventaris(
      values.nama_barang,
      values.jumlah,
      values.lokasi,
      values.keterangan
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
        <Button>Tambah Inventaris</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Tambah Data Inventaris</SheetTitle>
          <SheetDescription>
            Tambahkan inventaris disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="nama_barang"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Barang</FormLabel>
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
              name="jumlah"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jumlah</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      max="10000"
                      step="1"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lokasi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lokasi</FormLabel>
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
      </SheetContent>
    </Sheet>
  );
}
