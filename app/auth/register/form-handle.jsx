"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Library
import { register } from "@/lib/mutate-actions";

// Components
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { HashLoader } from "react-spinners";

const formSchema = z.object({
  namaLengkap: z.string().min(1, { message: "Nama Wajib Diisi!" }),
  email: z
    .string()
    .min(1, { message: "Email Wajib Diisi!" })
    .email({ message: "Format Email Salah!" }),
  jenisKelamin: z.enum(["Pria", "Wanita"], {
    required_error: "Anda Harus Memilih Jenis Kelamin!",
  }),
});

export default function RegisterFormHandle() {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      namaLengkap: "",
      email: "",
      jenisKelamin: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);
    const responses = await register(
      values.namaLengkap,
      values.email,
      values.jenisKelamin
    );
    if (!responses.status) {
      toast.error(responses.message);
      setLoading(false);
    } else {
      toast.success("Berhasil Registrasi");
      router.push(`/auth/verify/${responses.responses.data.register}`);
    }
  }

  return (
    <>
      {loading ? (
        <div className="flex justify-center">
          <HashLoader color="#b45309" size={50} />
        </div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="namaLengkap"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Lengkap</FormLabel>
                  <FormControl>
                    <Input placeholder="anonymous" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="m@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="jenisKelamin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jenis Kelamin</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValues={field.value}
                      className="flex space-x-12"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Pria" />
                        </FormControl>
                        <FormLabel>Laki-laki</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Wanita" />
                        </FormControl>
                        <FormLabel>Perempuan</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Daftar
            </Button>
          </form>
        </Form>
      )}
    </>
  );
}
