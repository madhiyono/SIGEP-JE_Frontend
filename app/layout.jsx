import "@/styles/globals.css";
import { noto_sans } from "@/lib/fonts";

import { cn } from "@/lib/utils";
import { ApolloWrapper } from "./apollo-wrapper";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "SIGEP-JE",
  description:
    "Sistem Informasi Gereja Pantekosta - Jemaat El-Shaddai, Bangkam, Mempawah",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={cn("antialiased", noto_sans.className)}>
        <NextTopLoader color="#B45309" />
        <ApolloWrapper>{children}</ApolloWrapper>
        <Toaster expand={true} richColors />
      </body>
    </html>
  );
}
