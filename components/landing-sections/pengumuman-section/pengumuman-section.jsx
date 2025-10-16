import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PostLoading from "@/components/post-loading";
import PengumumanData from "./pengumuman-data";

export default function PengumumanSection() {
  return (
    <section id="pengumuman" className="py-32 px-12 xl:px-32">
      <div className="relative text-center">
        <span className="text-sm font-medium italic text-gray-600">
          Memberitakan Kerajaan Allah Sudah Tiba
        </span>
        <h1 className="text-3xl font-extrabold text-amber-700">
          Pengumuman Terbaru Kami
        </h1>
        <Button
          className="xl:absolute xl:top-4 xl:right-0 bg-amber-600 hover:bg-amber-700 mt-4 xl:mt-0"
          asChild
        >
          <Link href="/pengumuman">Lihat Lainnya</Link>
        </Button>
      </div>
      <Suspense fallback={<PostLoading times={3} />}>
        <PengumumanData />
      </Suspense>
    </section>
  );
}
