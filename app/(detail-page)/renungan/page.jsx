import { Suspense } from "react";

// Components
import PostHeader from "@/components/post-header/post-header";
import PostLoading from "@/components/post-loading";
import PageRenunganData from "./page-renungan-data";

export const dynamic = "force-dynamic";

export default function RenunganPage() {
  return (
    <>
      <PostHeader title="Renungan" />
      <section className="px-12 xl:px-32 py-16">
        <div className="text-center">
          <span className="text-sm font-medium italic text-gray-600">
            Mewartakan Injil Ke Seluruh Dunia
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Kumpulan Renungan
          </h1>
        </div>
        <Suspense fallback={<PostLoading times={9} />}>
          <PageRenunganData />
        </Suspense>
      </section>
    </>
  );
}
