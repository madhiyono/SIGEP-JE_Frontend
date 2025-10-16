"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

// Lucide Icons
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "../ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

export default function DashboardHeaderMenu({ menu }) {
  const pathname = usePathname();

  return (
    <div className="flex w-full">
      <Sheet>
        <SheetTrigger className="xl:hidden block">
          <Menu color="white" />
        </SheetTrigger>
        <SheetContent side="left" className="w-80">
          <SheetHeader>
            <SheetTitle className="text-amber-600">Menu</SheetTitle>
            <SheetDescription className="flex flex-col w-full gap-4 pt-8 text-left">
              {menu.map((data) => {
                if (data.type === "dropdown") {
                  return (
                    <Collapsible key={data.title} className="w-full space-y-2">
                      <CollapsibleTrigger className="group" asChild>
                        <Button
                          className={`w-full flex justify-between hover:bg-amber-700 ${
                            pathname.startsWith(data.parentHref)
                              ? "bg-amber-900"
                              : "bg-amber-600"
                          }`}
                        >
                          {data.title}
                          <ChevronDown
                            className="relative top-[1px] transition-transform duration-[250] ease-in group-data-[state=open]:-rotate-180 h-3 w-3"
                            aria-hidden
                          />
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="space-y-2">
                        {data.list.map((list) => {
                          return (
                            <Button
                              className={`w-full flex justify-start hover:bg-amber-700 ${
                                pathname === list.href
                                  ? "bg-amber-900"
                                  : "bg-amber-600"
                              }`}
                              key={list.title}
                              asChild
                            >
                              <Link href={list.href}>{list.title}</Link>
                            </Button>
                          );
                        })}
                      </CollapsibleContent>
                    </Collapsible>
                  );
                } else {
                  return (
                    <Button
                      className={`flex justify-start  hover:bg-amber-700 ${
                        pathname === data.href ? "bg-amber-900" : "bg-amber-600"
                      }`}
                      key={data.title}
                      asChild
                    >
                      <Link href={data.href}>{data.title}</Link>
                    </Button>
                  );
                }
              })}
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <div className="hidden xl:flex flex-1 items-center space-x-6">
        {menu.map((data) => {
          if (data.type === "dropdown") {
            return (
              <DropdownMenu key={data.title}>
                <DropdownMenuTrigger className="group" asChild>
                  <div
                    className={`cursor-pointer text-white text-sm font-medium hover:underline data-[state=open]:font-semibold data-[state=open]:underline flex items-center ${
                      pathname.startsWith(data.parentHref)
                        ? "font-semibold underline"
                        : ""
                    }`}
                  >
                    {data.title}
                    <ChevronDown
                      className="relative top-[1px] transition-transform duration-[250] ease-in group-data-[state=open]:-rotate-180 h-3 w-3"
                      aria-hidden
                    />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-56 p-4" sideOffset={5}>
                  {data.list.map((list) => {
                    return (
                      <Link href={list.href} key={list.title}>
                        <DropdownMenuItem
                          className={
                            pathname === list.href
                              ? "bg-accent text-accent-foreground font-semibold"
                              : ""
                          }
                        >
                          {list.title}
                        </DropdownMenuItem>
                      </Link>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            );
          } else {
            return (
              <Link
                href={data.href}
                key={data.title}
                className={`text-white text-sm font-medium hover:underline ${
                  pathname === data.href ? "font-semibold underline" : ""
                }`}
              >
                {data.title}
              </Link>
            );
          }
        })}
      </div>
    </div>
  );
}
