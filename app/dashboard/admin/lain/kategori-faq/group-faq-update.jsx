"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateGroupFaq } from "@/lib/mutate-actions";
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
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
  nama_group: z.string().min(1, { message: "Field Wajib Diisi!" }),
});

export default function GroupFaqUpdate({ data }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    values: {
      nama_group: data.nama_group,
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await updateGroupFaq(
      data.id_group_faq,
      values.nama_group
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
          <SheetTitle>Ubah Kategori FAQ</SheetTitle>
          <SheetDescription>
            Ubah kategori FAQ disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[80vh]">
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
