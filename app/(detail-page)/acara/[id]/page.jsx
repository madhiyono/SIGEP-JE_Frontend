// Lucide Icons
import { MapPin, Minus } from "lucide-react";

// Library
import { dateFormatLong } from "@/lib/helps";
import { fetchDetailEvents } from "@/lib/query-actions";

// Components
import PostHeader from "@/components/post-header/post-header";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AcaraDetail({ params }) {
  const { data } = await fetchDetailEvents(params.id);
  const event = data.event;

  return (
    <>
      <PostHeader title="Acara" />
      <section className="px-12 xl:px-32 py-16">
        <div className="text-center">
          <span className="text-sm font-medium italic text-gray-600">
            Kepada Saudara-saudari Kami Terkasih
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Kami Mengundang Anda Beserta Keluarga
          </h1>
        </div>
        <div className="flex justify-center gap-2 my-6">
          {event.jenis_event === "Acara" ? (
            <Badge className="bg-rose-700 text-white">Acara</Badge>
          ) : (
            <Badge className="bg-emerald-700 text-white">Kegiatan</Badge>
          )}
          <Badge className="bg-amber-700 text-white">
            {event.kategori_event.kategori_event}
          </Badge>
        </div>
        <div className="text-center">
          <span className="font-bold text-gray-600">Menghadiri</span>
          <h1 className="text-4xl font-extrabold text-amber-700 xl:px-24">
            {event.nama_event}
          </h1>
          <p className="text-sm font-medium italic text-gray-600 mt-4">
            {event.keterangan}
          </p>
        </div>
        <div className="flex justify-center items-center gap-4 mt-8">
          <p className="px-2 py-1 font-bold bg-amber-700 text-white rounded text-center xl:text-left">
            {dateFormatLong(event.datetime_mulai)}
          </p>
          <Minus />
          <p className="px-2 py-1 font-bold bg-amber-700 text-white rounded text-center xl:text-left">
            {dateFormatLong(event.datetime_selesai)}
          </p>
        </div>
        <div className="text-center mt-16 flex flex-col items-center">
          <MapPin className="text-gray-600" />
          <span className="text-gray-600 italic font-medium">
            Lokasi Acara:
          </span>
          <h6 className="text-xl font-bold">{event.lokasi}</h6>
        </div>
        <div className="mt-12 border-t border-gray-600 flex flex-col xl:flex-row justify-between items-center">
          <div className="text-sm text-gray-600 mt-2">
            <p>Dibuat: {dateFormatLong(event.created_at)}</p>
            <p>Diperbaharui: {dateFormatLong(event.updated_at)}</p>
          </div>
          <p className="text-sm text-gray-600 mt-6 xl:mt-0">
            Oleh: {event.author.nama_lengkap}
          </p>
        </div>
      </section>
    </>
  );
}
