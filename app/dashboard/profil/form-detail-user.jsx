"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateDetailProfile } from "@/lib/mutate-actions";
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
import { Textarea } from "@/components/ui/textarea";
import { HashLoader } from "react-spinners";

const formSchema = z.object({
  alamat: z.string().optional(),
  rt_rw: z.string().optional(),
  kelurahan: z.string().optional(),
  kecamatan: z.string().optional(),
  kota_kabupaten: z.string().optional(),
  provinsi: z.string().optional(),
  kode_pos: z.string().optional(),
  status_pernikahan: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  asal_gereja: z.string().optional(),
  pendidikan: z.string().optional(),
  id_pekerjaan: z.string().optional(),
});

export default function FormDetailUser({ data, pekerjaan }) {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      alamat: data?.detail_user.alamat ? data?.detail_user.alamat : "",
      rt_rw: data?.detail_user.rt_rw ? data?.detail_user.rt_rw : "",
      kelurahan: data?.detail_user.kelurahan ? data?.detail_user.kelurahan : "",
      kecamatan: data?.detail_user.kecamatan ? data?.detail_user.kecamatan : "",
      kota_kabupaten: data?.detail_user.kota_kabupaten
        ? data?.detail_user.kota_kabupaten
        : "",
      provinsi: data?.detail_user.provinsi ? data?.detail_user.provinsi : "",
      kode_pos: data?.detail_user.kode_pos ? data?.detail_user.kode_pos : "",
      status_pernikahan: data?.detail_user.status_pernikahan,
      asal_gereja: data?.detail_user.asal_gereja
        ? data?.detail_user.asal_gereja
        : "",
      pendidikan: data?.detail_user.pendidikan
        ? data?.detail_user.pendidikan
        : "",
      id_pekerjaan: data?.detail_user.id_pekerjaan
        ? data?.detail_user.id_pekerjaan.toString()
        : "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await updateDetailProfile(
      values.alamat,
      values.rt_rw,
      values.kelurahan,
      values.kecamatan,
      values.kota_kabupaten,
      values.provinsi,
      values.kode_pos,
      values.status_pernikahan,
      values.asal_gereja,
      values.pendidikan,
      values.id_pekerjaan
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
        <CardTitle>Data Diri</CardTitle>
        <CardDescription>
          Ubah Data Diri Anda, Data Ini Bersifat Rahasia Harap Tidak
          Memberitahukan Kepada Siapapun.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="asal_gereja"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asal Gereja</FormLabel>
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
              name="provinsi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Provinsi</FormLabel>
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
              name="kota_kabupaten"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kota / Kabupaten</FormLabel>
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
              name="kecamatan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kecamatan</FormLabel>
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
              name="kelurahan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kelurahan</FormLabel>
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
              name="rt_rw"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>RT / RW</FormLabel>
                  <FormControl>
                    <Input placeholder="00/00" {...field} maxLength="5" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="alamat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat</FormLabel>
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
              name="kode_pos"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kode Pos</FormLabel>
                  <FormControl>
                    <Input placeholder="12345" {...field} maxLength="5" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status_pernikahan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status Pernikahan</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Status Pernikahan" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="BelumMenikah">
                        Belum Menikah
                      </SelectItem>
                      <SelectItem value="Menikah">Menikah</SelectItem>
                      <SelectItem value="CeraiMati">Cerai Mati</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pendidikan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pendidikan</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Pendidikan" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="TidakSekolah">
                        Tidak Sekolah
                      </SelectItem>
                      <SelectItem value="SD">Sekolah Dasar</SelectItem>
                      <SelectItem value="SMP">
                        Sekolah Menengah Pertama
                      </SelectItem>
                      <SelectItem value="SMA">Sekolah Menengah Atas</SelectItem>
                      <SelectItem value="D1">Diploma 1</SelectItem>
                      <SelectItem value="D2">Diploma 2</SelectItem>
                      <SelectItem value="D3">Diploma 3</SelectItem>
                      <SelectItem value="S1">Sarjana 1</SelectItem>
                      <SelectItem value="S2">Sarjana 2</SelectItem>
                      <SelectItem value="S3">Sarjana 3</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="id_pekerjaan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pekerjaan</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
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
