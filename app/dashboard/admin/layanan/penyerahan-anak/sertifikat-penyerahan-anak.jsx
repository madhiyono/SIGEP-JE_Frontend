"use client";

import { useState, useRef } from "react";
import Image from "next/image";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { deleteFile, sertifikatPenyerahanAnak } from "@/lib/mutate-actions";
import { generateUniqueID } from "@/lib/helps";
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
import { QRCode } from "react-qrcode-logo";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

const formSchema = z.object({
  unique_id: z.string().min(1, { message: "Field Wajib Diisi!" }),
  file: z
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

export default function SertifikatPenyerahanAnak({ selectedRow }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uniqueID, setUniqueID] = useState();
  const QRCodeRef = useRef();

  const data = selectedRow.rows[0].original;

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      unique_id: data.sertifikat?.unique_id ? data.sertifikat?.unique_id : "",
      file: "",
    },
  });

  function generateID() {
    const id = generateUniqueID();
    setUniqueID(id);
    form.setValue("unique_id", id);
  }

  function downloadQRCode() {
    QRCodeRef.current?.download();
  }

  async function onSubmit(values) {
    setLoading(true);

    if (data.sertifikat?.file) {
      await deleteFile("Sertifikat", data.sertifikat?.file);
    }

    const formData = new FormData();
    formData.append("file", values.file[0]);
    formData.append("jenis_file", "Sertifikat");

    const upload = await fetch(
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const uploadResponse = await upload.json();
    const sertifikatUrl = `sertifikat/${uploadResponse.fileName}`;

    const responses = await sertifikatPenyerahanAnak(
      data.sertifikat?.id_sertifikat,
      data.id_penyerahan_anak,
      `${process.env.NEXT_PUBLIC_UPLOAD_BASEURL}/public/${sertifikatUrl}`,
      values.unique_id
    );

    if (responses.status) {
      toast.success("Sertifikat Berhasil Diupload");
      form.reset();
      setOpen(false);
    } else {
      toast.error("Sertifikat Gagal Diupload");
    }

    setLoading(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors w-full hover:bg-muted disabled:opacity-50 disabled:hover:bg-white"
        disabled={data.status === "BelumProses" || data.status === "Ditolak"}
      >
        Sertifikat
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sertifikat Penyerahan Anak</SheetTitle>
          <SheetDescription>
            Tambahkan atau ubah sertifikat penyerahan anak disini. Klik simpan
            ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="unique_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ID Sertifikat</FormLabel>
                  <div className="flex space-x-2">
                    <FormControl>
                      <Input
                        placeholder="Lorem ipsum dolor sit amet."
                        {...field}
                        disabled
                      />
                    </FormControl>
                    {!data.sertifikat?.unique_id ? (
                      <Button type="button" onClick={generateID}>
                        Generate
                      </Button>
                    ) : (
                      ""
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            {data.sertifikat?.unique_id || uniqueID ? (
              <div className="flex items-center space-x-2">
                <QRCode
                  ref={QRCodeRef}
                  value={`${process.env.NEXT_PUBLIC_SERTIFIKAT_BASEURL}/${
                    data.sertifikat?.unique_id || uniqueID
                  }`}
                  size={100}
                  logoImage="/images/SIGEPJELogo.png"
                  logoWidth={30}
                />
                <Button type="button" onClick={downloadQRCode}>
                  Download
                </Button>
              </div>
            ) : (
              ""
            )}
            {data.sertifikat?.file ? (
              <div>
                <Image
                  src={data.sertifikat?.file}
                  alt="Sertifikat"
                  height={72}
                  width={72}
                />
                <span className="text-sm text-muted-foreground">
                  {data.sertifikat?.file.split("/")[5]}
                </span>
              </div>
            ) : (
              ""
            )}
            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>File Sertifikat</FormLabel>
                  <FormControl>
                    <Input
                      {...form.register("file")}
                      type="file"
                      accept="image/png, image/jpg"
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
