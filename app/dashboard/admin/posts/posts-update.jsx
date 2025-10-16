"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { deleteFile, updatePost } from "@/lib/mutate-actions";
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
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

const formSchema = z.object({
  judul_post: z.string().min(1, { message: "Field Wajib Diisi!" }),
  jenis_post: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  isi_post: z.string().min(1, { message: "Field Wajib Diisi!" }),
  gambar_post: z
    .instanceof(FileList)
    .optional()
    .refine((file) => {
      if (file.length === 0) return true;
      return !file || file?.[0]?.size <= MAX_UPLOAD_SIZE;
    }, "Ukuran File Harus Dibawah 3MB")
    .refine((file) => {
      if (file.length === 0) return true;
      return ACCEPTED_FILE_TYPES.includes(file?.[0]?.type);
    }, "Tipe File Harus PNG atau JPG"),
});

export default function PostsUpdate({ data }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    values: {
      judul_post: data?.judul_post,
      jenis_post: data?.jenis_post,
      isi_post: data?.isi_post,
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    let responses;
    if (values.gambar_post.length !== 0) {
      await deleteFile(values.jenis_post, data?.gambar_post);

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

      responses = await updatePost(
        data.id_post,
        data.jenis_post,
        values.judul_post,
        `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${gambar}`,
        values.isi_post
      );
    } else {
      responses = await updatePost(
        data.id_post,
        data.jenis_post,
        values.judul_post,
        data.gambar_post,
        values.isi_post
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
          <SheetTitle>Ubah Postingan</SheetTitle>
          <SheetDescription>
            Ubah postingan disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[80vh]">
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
              <div>
                <Image
                  src={data.gambar_post}
                  alt="Gambar Post"
                  height={72}
                  width={72}
                />
                <span className="text-sm text-muted-foreground">
                  {data.gambar_post.split("/")[5]}
                </span>
              </div>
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
