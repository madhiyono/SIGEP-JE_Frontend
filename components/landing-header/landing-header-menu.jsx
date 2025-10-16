"use client";

import React from "react";
import Link from "next/link";

// Lucide Icons
import { ChevronDown } from "lucide-react";

// Library
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";

// Components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LandingHeaderMenu({ variant }) {
  const linkVariant = cva("text-sm font-medium hover:underline", {
    variants: {
      variant: {
        light: "text-muted-foreground",
        dark: "text-white",
      },
    },
    defaultVariants: {
      variant: "light",
    },
  });

  return (
    <div className="flex items-center space-x-6">
      <Link href="#beranda" className={cn(linkVariant({ variant }))}>
        Beranda
      </Link>
      <Link href="#layanan" className={cn(linkVariant({ variant }))}>
        Layanan
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger className="group" asChild>
          <div
            className={cn(
              "cursor-pointer data-[state=open]:font-semibold data-[state=open]:underline flex items-center",
              linkVariant({ variant })
            )}
          >
            Artikel
            <ChevronDown
              className="relative top-[1px] transition-transform duration-[250] ease-in group-data-[state=open]:-rotate-180 h-3 w-3"
              aria-hidden
            />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56 p-4" sideOffset={5}>
          <Link href="#pengumuman">
            <DropdownMenuItem>Pengumuman</DropdownMenuItem>
          </Link>
          <Link href="#acara">
            <DropdownMenuItem>Acara</DropdownMenuItem>
          </Link>
          <Link href="#renungan">
            <DropdownMenuItem>Renungan</DropdownMenuItem>
          </Link>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger className="group" asChild>
          <div
            className={cn(
              "cursor-pointer data-[state=open]:font-semibold data-[state=open]:underline flex items-center",
              linkVariant({ variant })
            )}
          >
            Tentang Kami
            <ChevronDown
              className="relative top-[1px] transition-transform duration-[250] ease-in group-data-[state=open]:-rotate-180 h-3 w-3"
              aria-hidden
            />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56 p-4" sideOffset={5}>
          <Link href="#tentang_kami">
            <DropdownMenuItem>Tentang Kami</DropdownMenuItem>
          </Link>
          <Link href="/pertanyaan-umum">
            <DropdownMenuItem>Pertanyaan Umum</DropdownMenuItem>
          </Link>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
