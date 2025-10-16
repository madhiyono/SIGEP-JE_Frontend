"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createGroupFaq } from "@/lib/mutate-actions";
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

const formSchema = z.object({
  nama_group: z.string().min(1, { message: "Field Wajib Diisi!" }),
});

export default function GroupFaqCreate() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nama_group: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await createGroupFaq(values.nama_group);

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
        <Button>Tambah Kategori</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Tambah Kategori FAQ</SheetTitle>
          <SheetDescription>
            Tambahkan kategori FAQ disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="nama_group"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kategori FAQ</FormLabel>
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
