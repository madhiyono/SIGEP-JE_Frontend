"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateBaptis } from "@/lib/mutate-actions";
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

const formSchema = z.object({
  baptis_tempat: z.string().optional(),
  baptis_tanggal: z.string().optional(),
  id_user_pendeta: z.string().optional(),
  status: z.string().min(1, { message: "Field Wajib Dipilih!" }),
});

export default function BaptisUpdate({ selectedRow, users }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const data = selectedRow.rows[0].original;

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      baptis_tanggal: data.baptis_tanggal
        ? new Date(data.baptis_tanggal).toISOString().substring(0, 10)
        : "",
      baptis_tempat: data.baptis_tempat ? data.baptis_tempat : "",
      id_user_pendeta: data.id_user_pendeta ? data.id_user_pendeta : "",
      status: data.status ? data.status : "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await updateBaptis(
      data.id_baptis,
      values.baptis_tanggal
        ? new Date(values.baptis_tanggal).toISOString()
        : null,
      values.baptis_tempat,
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
          <SheetTitle>Respon Layanan Baptis</SheetTitle>
          <SheetDescription>
            Respon layanan baptis disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="baptis_tempat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tempat Baptis</FormLabel>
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
              name="baptis_tanggal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tanggal Baptis</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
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
      </SheetContent>
    </Sheet>
  );
}
