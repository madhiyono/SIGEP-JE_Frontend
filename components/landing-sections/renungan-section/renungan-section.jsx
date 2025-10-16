import Link from "next/link";
import { Suspense } from "react";

// Components
import { Button } from "@/components/ui/button";
import PostLoading from "@/components/post-loading";
import RenunganData from "./renungan-data";

export default function RenunganSection() {
  return (
    <section id="renungan" className="bg-amber-200 py-32 px-12 xl:px-32">
      <div className="relative text-center">
        <span className="text-sm font-medium italic text-gray-600">
          Mewartakan Injil Ke Seluruh Dunia
        </span>
        <h1 className="text-3xl font-extrabold text-amber-700">
          Renungan Terbaru Gereja
        </h1>
        <Button
          className="xl:absolute xl:top-4 xl:right-0 bg-amber-600 hover:bg-amber-700 mt-4 xl:mt-0"
          asChild
        >
          <Link href="/renungan">Lihat Lainnya</Link>
        </Button>
      </div>
      <Suspense fallback={<PostLoading times={3} />}>
        <RenunganData />
      </Suspense>
    </section>
  );
}
