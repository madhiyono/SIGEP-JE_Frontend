import { Suspense } from "react";

// Components
import PostHeader from "@/components/post-header/post-header";
import PageFAQData from "./page-faq-data";
import { Skeleton } from "@/components/ui/skeleton";

export const dynamic = "force-dynamic";

export default function FAQPage() {
  return (
    <>
      <PostHeader title="Pertanyaan Umum" />
      <section className="px-12 xl:px-32 py-16">
        <div className="text-center">
          <span className="text-sm font-medium italic text-gray-600">
            Jawaban Cepat untuk Pertanyaan Anda
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Pertanyaan Umum
          </h1>
        </div>
        <Suspense fallback={<Skeleton className="w-full h-[25rem]" />}>
          <PageFAQData />
        </Suspense>
      </section>
    </>
  );
}
