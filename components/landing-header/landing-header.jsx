"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// Lucide Icons
import {
  LogIn,
  Facebook as FbIcon,
  Instagram as IgIcon,
  Menu,
} from "lucide-react";

// Library
import { roboto_slab } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/mutate-actions";

// Components
import { Button } from "@/components/ui/button";
import LandingHeaderMenu from "./landing-header-menu";
import LandingAvatar from "./landing-avatar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Separator } from "../ui/separator";

export default function LandingHeader({ tokenData }) {
  const router = useRouter();

  const [headerClassName, setHeaderClassName] = useState(
    "absolute grid top-0 left-0 grid-cols-1 xl:grid-cols-3"
  );
  const [leftClassName, setLeftClassName] = useState("flex");
  const [centerClassName, setCenterClassName] = useState(
    "hidden xl:flex xl:justify-center"
  );
  const [centerVariant, setCenterVariant] = useState("dark");
  const [textVariant, setTextVariant] = useState("text-white");

  const scrollHandle = () => {
    if (window.scrollY > 100) {
      setHeaderClassName(
        "w-[55vw] hidden xl:grid fixed top-4 left-[50%] translate-x-[-50%] grid-cols-2 rounded-lg bg-white shadow-lg"
      );
      setLeftClassName("hidden");
      setCenterClassName("");
      setCenterVariant("light");
      setTextVariant("");
    } else {
      setHeaderClassName(
        "absolute grid top-0 left-0 grid-cols-1 xl:grid-cols-3"
      );
      setLeftClassName("flex");
      setCenterClassName("hidden xl:flex xl:justify-center");
      setCenterVariant("dark");
      setTextVariant("text-white");
    }
  };

  useEffect(() => {
    scrollHandle();
    window.addEventListener("scroll", scrollHandle);
  }, []);

  async function logoutHandle(event) {
    event.preventDefault();

    await logout();
    router.push("/");
  }

  return (
    <header
      className={cn(
        "z-30 items-center px-6 xl:px-6 py-6 xl:py-4 transition-all",
        headerClassName
      )}
    >
      {/* Left Side */}
      <div className={cn("items-center gap-6", leftClassName)}>
        <Sheet>
          <SheetTrigger className="xl:hidden block">
            <Menu color="white" />
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-6 pt-8">
                <Image
                  width={42}
                  height={12}
                  src={"/images/GPdIBangkamLogo.png"}
                  alt="Logo"
                />
                <span
                  className={cn(
                    "font-semibold uppercase text-left",
                    roboto_slab.className
                  )}
                >
                  Gereja Pantekosta di Indonesia - Bangkam
                </span>
              </SheetTitle>
              <SheetDescription className="flex flex-col w-full gap-4 pt-8">
                <Button
                  variant="outline"
                  className={cn("bg-transparent")}
                  asChild
                >
                  <Link href="/pertanyaan-umum">Pertanyaan Umum</Link>
                </Button>
                <Separator />
                {tokenData ? (
                  <>
                    <div className="flex flex-col justify-center items-center py-2 border-2 border-secondary rounded">
                      <p className="font-semibold">{tokenData.name}</p>
                      <span className="text-xs font-light">
                        {tokenData.email}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      className={cn("bg-transparent")}
                      asChild
                    >
                      <Link href="/dashboard/profil">Profil</Link>
                    </Button>
                    <Button
                      variant="outline"
                      className={cn("bg-transparent")}
                      asChild
                    >
                      <Link
                        href={
                          tokenData.role === "Admin"
                            ? "/dashboard/admin"
                            : "/dashboard/user"
                        }
                      >
                        Dashboard
                      </Link>
                    </Button>
                    <Separator />
                    <Button onClick={logoutHandle}>Keluar</Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className={cn("bg-transparent")}
                      asChild
                    >
                      <Link href="/auth/login">Masuk</Link>
                    </Button>
                    <Button
                      className="bg-emerald-600 hover:bg-emerald-700"
                      asChild
                    >
                      <Link href="/auth/register">
                        <LogIn className="mr-2 h-4 w-4" /> Gabung
                      </Link>
                    </Button>
                  </>
                )}
                <div className="space-x-4">
                  <Button variant="outline" size="icon" asChild>
                    <Link href={process.env.NEXT_PUBLIC_FB_URL}>
                      <FbIcon className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <Link href={process.env.NEXT_PUBLIC_IG_URL}>
                      <IgIcon className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Image
          width={42}
          height={12}
          src={"/images/GPdIBangkamLogo.png"}
          className="hidden xl:block"
          alt="Logo"
        />
        <span
          className={cn(
            "font-semibold uppercase",
            roboto_slab.className,
            textVariant
          )}
        >
          Gereja Pantekosta di Indonesia - Bangkam
        </span>
      </div>
      {/* Center Side */}
      <div className={centerClassName}>
        <LandingHeaderMenu variant={centerVariant} />
      </div>
      {/* Right Side */}
      <div className="hidden xl:ml-auto xl:flex xl:items-center xl:gap-2">
        <div>
          <Button variant="ghost" className={textVariant} size="icon" asChild>
            <Link href={process.env.NEXT_PUBLIC_FB_URL}>
              <FbIcon className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" className={textVariant} size="icon" asChild>
            <Link href={process.env.NEXT_PUBLIC_IG_URL}>
              <IgIcon className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        {tokenData ? (
          <LandingAvatar
            name={tokenData.name}
            email={tokenData.email}
            role={tokenData.role}
          />
        ) : (
          <>
            <Button
              variant="outline"
              className={cn("bg-transparent ml-6", textVariant)}
              asChild
            >
              <Link href="/auth/login">Masuk</Link>
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/auth/register">
                <LogIn className="mr-2 h-4 w-4" /> Gabung
              </Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
