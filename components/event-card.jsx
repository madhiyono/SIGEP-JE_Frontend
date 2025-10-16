import Link from "next/link";

// Components
import { Button } from "@/components/ui/button";
import { Badge } from "./ui/badge";

export default function EventCard({
  id,
  tahun,
  hari,
  tanggal,
  bulan,
  title,
  lokasi,
  type,
  jenis,
}) {
  return (
    <div className="bg-white rounded-lg px-6 py-8 grid xl:grid-cols-[200px_minmax(400px,_1fr)_200px] items-center space-y-4 xl:space-y-0 xl:space-x-12 shadow-lg">
      <div className="flex">
        <h1 className="-rotate-90 tracking-[0.3em] font-bold">{tahun}</h1>
        <div className="-ml-7">
          <h1 className="text-4xl font-bold">{hari}</h1>
          <span className="font-medium tracking-[0.3em]">
            {tanggal} {bulan}
          </span>
        </div>
      </div>
      <div>
        <div className="flex gap-2">
          {type === "Acara" ? (
            <Badge className="bg-rose-700 text-white">Acara</Badge>
          ) : (
            <Badge className="bg-emerald-700 text-white">Kegiatan</Badge>
          )}
          <Badge className="bg-amber-700 text-white">{jenis}</Badge>
        </div>
        <h1 className="text-4xl font-bold line-clamp-2 xl:line-clamp-1 mt-4 xl:mt-0">
          {title}
        </h1>
        <span className="text-sm italic">{lokasi}</span>
      </div>
      <Button variant="outline" asChild>
        <Link href={`/acara/${id}`}>Detail Acara</Link>
      </Button>
    </div>
  );
}
