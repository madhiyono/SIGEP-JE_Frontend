"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Dicebear Avatar
import { createAvatar } from "@dicebear/core";
import { initials } from "@dicebear/collection";

// Library
import { logout } from "@/lib/mutate-actions";

// Components
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LandingAvatar({ name, email, role }) {
  const router = useRouter();

  const avatarUri = useMemo(() => {
    return createAvatar(initials, {
      seed: name,
      backgroundType: ["gradientLinear"],
    }).toDataUri();
  }, [name]);

  async function logoutHandle(event) {
    event.preventDefault();

    await logout();
    router.push("/");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer h-8 w-8">
          <AvatarImage src={avatarUri} alt="Avatar" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 p-4" sideOffset={5}>
        <DropdownMenuLabel className="py-0 font-medium">
          {name}
        </DropdownMenuLabel>
        <DropdownMenuLabel className="py-0 pb-1.5 text-xs font-light text-secondary-foreground">
          {email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Link href="/dashboard/profil">
          <DropdownMenuItem>Profil</DropdownMenuItem>
        </Link>
        <Link href={role === "Admin" ? "/dashboard/admin" : "/dashboard/user"}>
          <DropdownMenuItem>Dashboard</DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logoutHandle}>Keluar</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
