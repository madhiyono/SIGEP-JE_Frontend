import Link from "next/link";

// Lucide Icons
import { Bell } from "lucide-react";

// Components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export default function DashboardNotification() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative" size="icon">
          <Bell className="h-6 w-6" />
          <div className="absolute top-0 left-0 bg-rose-900 rounded-full h-5 w-5">
            <span className="text-white text-xs font-semibold">1</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-96 p-4" sideOffset={5}>
        <DropdownMenuLabel className="py-0 font-medium">
          Pemberitahuan
        </DropdownMenuLabel>
        <DropdownMenuLabel className="py-0 pb-1.5 text-xs font-light text-secondary-foreground">
          Hello World
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Link href="#">
          <DropdownMenuItem>Profil</DropdownMenuItem>
        </Link>
        <Link href="/">
          <DropdownMenuItem>Halaman Awal</DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Keluar</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
