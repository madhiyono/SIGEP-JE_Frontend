"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPost } from "@/lib/mutate-actions";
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

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

const formSchema = z.object({
  judul_post: z.string().min(1, { message: "Field Wajib Diisi!" }),
  jenis_post: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  isi_post: z.string().min(1, { message: "Field Wajib Diisi!" }),
  gambar_post: z
    .instanceof(FileList)
    .refine((file) => {
      return file?.length >= 1;
    }, "Field Wajib Diupload!")
    .refine((file) => {
      return !file || file?.[0]?.size <= MAX_UPLOAD_SIZE;
    }, "Ukuran File Harus Dibawah 3MB")
    .refine((file) => {
      console.log(file);
      return ACCEPTED_FILE_TYPES.includes(file?.[0]?.type);
    }, "Tipe File Harus PNG atau JPG"),
});

export default function PostsCreate() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      judul_post: "",
      jenis_post: "",
      isi_post: "",
      gambar_post: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);
    const formData = new FormData();
    formData.append("file", values.gambar_post[0]);
    formData.append("jenis_file", values.jenis_post);

    const upload = await fetch(
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const uploadResponse = await upload.json();
    const gambar =
      values.jenis_post === "Pengumuman"
        ? `pengumuman/${uploadResponse.fileName}`
        : `renungan/${uploadResponse.fileName}`;

    const responses = await createPost(
      values.jenis_post,
      values.judul_post,
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${gambar}`,
      values.isi_post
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
        <Button>Tambah Postingan</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Tambah Postingan</SheetTitle>
          <SheetDescription>
            Tambahkan postingan disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="judul_post"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Judul Post</FormLabel>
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
              name="jenis_post"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jenis Post</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Jenis Post" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Pengumuman">Pengumuman</SelectItem>
                      <SelectItem value="Renungan">Renungan</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isi_post"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Isi Post</FormLabel>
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
              name="gambar_post"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gambar</FormLabel>
                  <FormControl>
                    <Input
                      {...form.register("gambar_post")}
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
