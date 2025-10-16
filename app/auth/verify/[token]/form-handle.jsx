"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Library
import { resendToken, verifyToken } from "@/lib/mutate-actions";
import jwt from "jsonwebtoken";

// Components
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_CHARS } from "input-otp";
import { toast } from "sonner";
import { HashLoader } from "react-spinners";

export default function VerifyFormHandle({ token }) {
  const [submitLoading, setSubmitLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [countdown, setCountdown] = useState(120);

  const router = useRouter();

  useEffect(() => {
    setIsLoading(true);
    const interval = setInterval(() => {
      setCountdown(countdown - 1);
    }, 1000);

    if (countdown === 0) {
      clearInterval(interval);
      setIsLoading(false);
    }

    return () => {
      clearInterval(interval);
    };
  }, [countdown]);

  const resendHandle = () => {
    setCountdown(120);
  };

  async function resendSubmit() {
    resendHandle();
    const responses = await resendToken(token);
    if (!responses.status) {
      toast.error(responses.message);
    } else {
      toast.success("Berhasil Mengirim Ulang Email");
    }
  }

  async function onSubmit(value) {
    setSubmitLoading(true);
    const formattedValue = value.toUpperCase();
    const responses = await verifyToken(formattedValue, token);
    if (!responses.status) {
      toast.error(responses.message);
      setSubmitLoading(false);
    } else {
      toast.success("Verifikasi Berhasil!");

      const tokenData = jwt.decode(responses.responses.data.verifyToken.token);
      if (tokenData.role === "Admin") {
        router.push(`/dashboard/admin`);
      } else {
        router.push(`/dashboard/user`);
      }
    }
  }

  return (
    <>
      {submitLoading ? (
        <div className="flex justify-center">
          <HashLoader color="#b45309" size={50} />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <InputOTP
            maxLength={6}
            autoFocus
            pattern={REGEXP_ONLY_CHARS}
            onComplete={onSubmit}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          {isLoading ? (
            <span className="text-sm font-medium px-4 py-2">
              {countdown} Detik
            </span>
          ) : (
            <Button onClick={resendSubmit} variant="ghost">
              Kirim Ulang
            </Button>
          )}
        </div>
      )}
    </>
  );
}
