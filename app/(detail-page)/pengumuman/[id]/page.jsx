import Image from "next/image";

// Lucide Icons
import { Dot } from "lucide-react";

// Library
import { dateFormatLong } from "@/lib/helps";
import { fetchDetailPosts } from "@/lib/query-actions";

// Components
import PostHeader from "@/components/post-header/post-header";

export const dynamic = "force-dynamic";

export default async function PengumumanDetail({ params }) {
  const { data } = await fetchDetailPosts(params.id);
  const pengumuman = data.post;

  return (
    <>
      <PostHeader title="Pengumuman" />
      <section className="px-12 xl:px-32 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-amber-700 xl:px-24">
            {pengumuman.judul_post}
          </h1>
          <p className="text-sm font-medium text-gray-600 mt-4">
            {pengumuman.author.nama_lengkap}
          </p>
        </div>
        <div className="relative h-48 xl:h-[27rem] mt-12 xl:mx-32">
          <Image
            alt="Image"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mMsrAcAAWcA8pBV+F4AAAAASUVORK5CYII="
            src={pengumuman.gambar_post}
            fill
            sizes="50vw"
            className="object-cover rounded-xl"
          />
        </div>
        <div className="text-sm text-gray-600 mt-2 xl:px-32">
          <p>Dibuat: {dateFormatLong(pengumuman.created_at)}</p>
          <p>Diperbaharui: {dateFormatLong(pengumuman.updated_at)}</p>
        </div>
        <div className="flex justify-center my-8">
          <Dot />
          <Dot />
          <Dot />
        </div>
        <p className="text-justify first-letter:text-5xl first-letter:float-left first-letter:pr-2 first-letter:font-bold">
          {pengumuman.isi_post}
        </p>
      </section>
    </>
  );
}
