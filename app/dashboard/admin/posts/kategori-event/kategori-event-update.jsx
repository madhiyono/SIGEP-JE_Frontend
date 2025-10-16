"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateKategoriEvent } from "@/lib/mutate-actions";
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
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
  kategori_event: z.string().min(1, { message: "Field Wajib Diisi!" }),
  keterangan: z.string().min(1, { message: "Field Wajib Dipilih!" }),
});

export default function KategoriEventUpdate({ data }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    values: {
      kategori_event: data.kategori_event,
      keterangan: data.keterangan,
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await updateKategoriEvent(
      data.id_kategori_event,
      values.kategori_event,
      values.keterangan
    );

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
          <SheetTitle>Ubah Kategori Acara</SheetTitle>
          <SheetDescription>
            Ubah kategori acara disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[80vh]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="kategori_event"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Kategori Acara</FormLabel>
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
