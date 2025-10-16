"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Library
import { login } from "@/lib/mutate-actions";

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
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { HashLoader } from "react-spinners";

const formSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email Wajib Diisi!" })
    .email({ message: "Format Email Salah!" }),
});

export default function LoginFormHandle() {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values) {
    setLoading(true);
    const responses = await login(values.email);
    if (!responses.status) {
      toast.error(responses.message);
      setLoading(false);
    } else {
      toast.success("Berhasil Login");
      router.push(`/auth/verify/${responses.responses.data.login}`);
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
            <Button type="submit" className="w-full">
              Masuk
            </Button>
          </form>
        </Form>
      )}
    </>
  );
}
