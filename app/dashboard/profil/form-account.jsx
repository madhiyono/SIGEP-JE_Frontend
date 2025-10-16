"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateKredensialProfile } from "@/lib/mutate-actions";
import { toast } from "sonner";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

const formSchema = z.object({
  nama_lengkap: z.string().min(1, { message: "Field Wajib Diisi!" }),
  email_user: z.string().min(1, { message: "Field Wajib Diisi!" }),
  no_telp: z.string().optional(),
  tempat_lahir: z.string().optional(),
  tanggal_lahir: z.string().optional(),
  jenis_kelamin: z.string().min(1, { message: "Field Wajib Dipilih!" }),
});

export default function FormAccount({ data }) {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nama_lengkap: data?.nama_lengkap,
      email_user: data?.email_user,
      no_telp: data?.no_telp ? data?.no_telp : "",
      tempat_lahir: data?.tempat_lahir ? data?.tempat_lahir : "",
      tanggal_lahir: data?.tanggal_lahir
        ? new Date(data?.tanggal_lahir).toISOString().substring(0, 10)
        : "",
      jenis_kelamin: data?.jenis_kelamin,
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await updateKredensialProfile(
      values.nama_lengkap,
      values.no_telp,
      values.tempat_lahir,
      values.tanggal_lahir
        ? new Date(values.tanggal_lahir).toISOString()
        : null,
      values.jenis_kelamin
    );

    if (responses.status) {
      toast.success("Ubah Profil Berhasil");
    } else {
      toast.error("Ubah Profil Gagal");
      form.reset();
    }

    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Kredensial</CardTitle>
        <CardDescription>
          Ubah Data Akun Anda, Data Ini Bersifat Rahasia Harap Tidak
          Memberitahukan Kepada Siapapun.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="nama_lengkap"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Lengkap</FormLabel>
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
              name="email_user"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Akun</FormLabel>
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
              name="no_telp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nomor Telepon</FormLabel>
                  <FormControl>
                    <Input placeholder="081234567890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tempat_lahir"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tempat Lahir</FormLabel>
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
              name="tanggal_lahir"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tanggal Lahir</FormLabel>
                  <Input type="date" {...field} />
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
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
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
      </CardContent>
    </Card>
  );
}
