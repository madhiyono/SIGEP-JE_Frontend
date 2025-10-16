import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

export default function AuthHeader({ title, link }) {
  return (
    <header className="fixed z-10 w-full flex justify-between items-center px-10 pt-5">
      <Link href="/">
        <Image
          width={42}
          height={12}
          src={"/images/GPdIBangkamLogo.png"}
          alt="Logo"
        />
      </Link>
      <Button variant="ghost" className="hidden xl:block" asChild>
        <Link href={link}>{title}</Link>
      </Button>
      <Button className="block xl:hidden" asChild>
        <Link href={link}>{title}</Link>
      </Button>
    </header>
  );
}
