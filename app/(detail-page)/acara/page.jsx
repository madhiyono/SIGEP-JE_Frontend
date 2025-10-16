import { Suspense } from "react";

// Components
import PostHeader from "@/components/post-header/post-header";
import EventLoading from "@/components/event-loading";
import PageAcaraData from "./page-acara-data";

export const dynamic = "force-dynamic";

export default function AcaraPage() {
  return (
    <>
      <PostHeader title="Acara" />
      <section className="px-8 xl:px-32 py-16">
        <div className="text-center">
          <span className="text-sm font-medium italic text-gray-600">
            Bersatu dalam Roh Kudus
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Kumpulan Acara
          </h1>
        </div>
        <Suspense fallback={<EventLoading times={9} />}>
          <PageAcaraData />
        </Suspense>
      </section>
    </>
  );
}
