import { Suspense } from "react";

// Components
import PostHeader from "@/components/post-header/post-header";
import PostLoading from "@/components/post-loading";
import PagePengumumanData from "./page-pengumuman-data";

export const dynamic = "force-dynamic";

export default function PengumumanPage() {
  return (
    <>
      <PostHeader title="Pengumuman" />
      <section className="px-12 xl:px-32 py-16">
        <div className="text-center">
          <span className="text-sm font-medium italic text-gray-600">
            Memberitakan Kerajaan Allah Sudah Tiba
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Kumpulan Pengumuman
          </h1>
        </div>
        <Suspense fallback={<PostLoading times={9} />}>
          <PagePengumumanData />
        </Suspense>
      </section>
    </>
  );
}
