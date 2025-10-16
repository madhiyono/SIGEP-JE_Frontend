"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFaq } from "@/lib/mutate-actions";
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
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HashLoader } from "react-spinners";

const formSchema = z.object({
  pertanyaan: z.string().min(1, { message: "Field Wajib Diisi!" }),
  Jawaban: z.string().min(1, { message: "Field Wajib Dipilih!" }),
  id_group_faq: z.string().min(1, { message: "Field Wajib Diisi!" }),
});

export default function FAQCreate({ group }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pertanyaan: "",
      Jawaban: "",
      id_group_faq: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);

    const responses = await createFaq(
      values.pertanyaan,
      values.Jawaban,
      values.id_group_faq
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
        <Button>Tambah FAQ</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Tambah FAQ</SheetTitle>
          <SheetDescription>
            Tambahkan FAQ disini. Klik simpan ketika sudah selesai.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[80vh]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="pertanyaan"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pertanyaan</FormLabel>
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
                name="Jawaban"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jawaban</FormLabel>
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
                name="id_group_faq"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kategori FAQ</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih Kategori FAQ" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {group.map((g) => {
                          return (
                            <SelectItem
                              key={g.id_group_faq}
                              value={g.id_group_faq.toString()}
                            >
                              {g.nama_group}
                            </SelectItem>
                          );
                        })}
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
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
