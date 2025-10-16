"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updatePernikahan } from "@/lib/mutate-actions";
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
import { HashLoader } from "react-spinners";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
  gereja_nikah: z.string().optional(),
  datetime_nikah: z.string().optional(),
  petugas_catatan_sipil: z.string().optional(),
  datetime_catatan_sipil: z.string().optional(),
  lokasi_catatan_sipil: z.string().optional(),
  id_user_pendeta: z.string().optional(),
  status: z.string().min(1, { message: "Field Wajib Dipilih!" }),
});

export default function PernikahanUpdate({ selectedRow, users }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const data = selectedRow.rows[0].original;

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      datetime_nikah: data.datetime_nikah
        ? new Date(data.datetime_nikah).toISOString().substring(0, 16)
        : "",
      gereja_nikah: data.gereja_nikah ? data.gereja_nikah : "",
      petugas_catatan_sipil: data.detail_pernikahan?.petugas_catatan_sipil
        ? data.detail_pernikahan?.petugas_catatan_sipil
        : "",
      datetime_catatan_sipil: data.detail_pernikahan?.datetime_catatan_sipil
        ? new Date(data.detail_pernikahan?.datetime_catatan_sipil)
            .toISOString()
            .substring(0, 16)
        : "",
      lokasi_catatan_sipil: data.detail_pernikahan?.lokasi_catatan_sipil
        ? data.detail_pernikahan?.lokasi_catatan_sipil
        : "",
      id_user_pendeta: data.id_user_pendeta ? data.id_user_pendeta : "",
      status: data.status ? data.status : "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await updatePernikahan(
      data.id_pernikahan,
      values.datetime_nikah
        ? new Date(values.datetime_nikah).toISOString()
        : null,
      values.gereja_nikah,
      values.petugas_catatan_sipil,
      values.datetime_catatan_sipil
        ? new Date(values.datetime_catatan_sipil).toISOString()
        : null,
      values.lokasi_catatan_sipil,
      values.id_user_pendeta,
      values.status
    );

    if (responses.status) {
      toast.success("Ubah Data Berhasil");
      form.reset();
      setOpen(false);
    } else {
      toast.error("Ubah Data Gagal");
    }

    setLoading(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors w-full hover:bg-muted">
        Respon Layanan
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Respon Layanan Pernikahan</SheetTitle>
          <SheetDescription>
            Respon layanan pernikahan disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[80vh]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="gereja_nikah"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gereja Pemberkatan</FormLabel>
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
                name="datetime_nikah"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Waktu Pemberkatan</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lokasi_catatan_sipil"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lokasi Catatan Sipil</FormLabel>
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
                name="datetime_catatan_sipil"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Waktu Catatan Sipil</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="petugas_catatan_sipil"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Petugas Catatan Sipil</FormLabel>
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
                        {users.map((user) => (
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
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih Status" />
                        </SelectTrigger>
                      </FormControl>
                      {data.sertifikat?.id_sertifikat ? (
                        <SelectContent>
                          <SelectItem value="Proses">Proses</SelectItem>
                          <SelectItem value="Selesai">Selesai</SelectItem>
                        </SelectContent>
                      ) : (
                        <SelectContent>
                          <SelectItem value="BelumProses">
                            Belum Proses
                          </SelectItem>
                          <SelectItem value="Proses">Proses</SelectItem>
                          <SelectItem value="Selesai">Selesai</SelectItem>
                          <SelectItem value="Ditolak">Ditolak</SelectItem>
                        </SelectContent>
                      )}
                    </Select>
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
