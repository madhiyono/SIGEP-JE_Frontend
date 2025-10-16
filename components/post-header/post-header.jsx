import Image from "next/image";

// Library
import { cn } from "@/lib/utils";
import { roboto_slab } from "@/lib/fonts";

// Components
import ReturnButton from "./return-button";

export default function PostHeader({ title }) {
  return (
    <header className="bg-cover bg-center bg-[url('/images/bg-page.webp')]">
      <div className="bg-black/50">
        <div className="flex justify-between items-center px-4 md:px-6 py-4">
          <ReturnButton />
          <div className="hidden xl:flex items-center gap-6 max-w-80">
            <span
              className={cn(
                "font-semibold uppercase text-white text-end",
                roboto_slab.className
              )}
            >
              Gereja Pantekosta di Indonesia - Bangkam
            </span>
            <Image
              width={42}
              height={12}
              src={"/images/GPdIBangkamLogo.png"}
              alt="Logo"
            />
          </div>
        </div>
        <h1 className="text-white text-4xl xl:text-5xl font-bold py-8 px-4 xl:px-16 mt-12 xl:mt-0">
          {title}
        </h1>
      </div>
    </header>
  );
}
