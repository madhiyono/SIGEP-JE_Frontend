import Image from "next/image";

import { fetchSertifikat } from "@/lib/query-actions";
import { dateFormatShort } from "@/lib/helps";
import { cn } from "@/lib/utils";

// Components
import PostHeader from "@/components/post-header/post-header";
import { buttonVariants } from "@/components/ui/button";

export default async function VerifySertifikat({ params }) {
  const uniqueId = params.id;
  const { data } = await fetchSertifikat(uniqueId);

  return (
    <>
      <PostHeader title="Sertifikat" />
      <section className="relative px-64 py-16">
        <div className="text-center mb-16">
          <span className="text-sm font-medium italic text-gray-600">
            Verifikasi Keaslian Sertifikat
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Sertifikat Layanan
          </h1>
        </div>
        {data.sertifikat ? (
          <a
            target="_blank"
            href={data.sertifikat.file}
            className={cn("absolute top-20 right-64", buttonVariants())}
            rel="noopener noreferrer"
          >
            Download
          </a>
        ) : (
          ""
        )}
        {data.sertifikat ? (
          // Sertifikat Valid
          <section className="mt-12">
            <div className="relative h-[30rem]">
              <Image
                alt="Image"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mMsrAcAAWcA8pBV+F4AAAAASUVORK5CYII="
                src={data.sertifikat.file}
                fill
                sizes="(max-width: 480px) 480px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="text-center mt-16">
              <h1 className="text-3xl font-bold text-emerald-700">
                Sertifikat Valid
              </h1>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">ID Sertifikat</h3>
                <p className="text-gray-600">{data.sertifikat.id_sertifikat}</p>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Unique ID</h3>
                <p className="text-gray-600">{data.sertifikat.unique_id}</p>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Created At</h3>
                <p className="text-gray-600">
                  {dateFormatShort(data.sertifikat.created_at)}
                </p>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex justify-center mt-12">
            <h1 className="text-3xl font-bold text-rose-700">
              Sertifikat Tidak Valid
            </h1>
          </div>
        )}
      </section>
    </>
  );
}
