"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Components;
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AcaraCountdown({ data }) {
  const [stateTime, setStateTime] = useState(new Date(data[0]?.datetime_mulai));
  const [hari, setHari] = useState(0);
  const [jam, setJam] = useState(0);
  const [menit, setMenit] = useState(0);
  const [detik, setDetik] = useState(0);

  useEffect(() => {
    const updateTime = setInterval(() => {
      const now = new Date();
      const distance = stateTime - now;

      if (distance > 0) {
        setHari(Math.floor(distance / (1000 * 60 * 60 * 24)));
        setJam(
          Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        );
        setMenit(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
        setDetik(Math.floor((distance % (1000 * 60)) / 1000));
      } else {
        clearInterval(updateTime);
        data.shift();
        setStateTime(new Date(data[0]?.datetime_mulai));
      }
    }, 1000);

    return () => {
      clearInterval(updateTime);
    };
  }, [data, stateTime]);

  return (
    <>
      <h3 className="font-medium text-center">{data[0]?.nama_event}</h3>
      <div className="flex gap-2 justify-center mt-2">
        {data[0]?.jenis_event === "Acara" ? (
          <Badge className="bg-rose-700 text-white">Acara</Badge>
        ) : (
          <Badge className="bg-emerald-700 text-white">Kegiatan</Badge>
        )}
        <Badge className="bg-amber-700 text-white">
          {data[0]?.kategori_event.kategori_event}
        </Badge>
      </div>
      <div className="mt-2 flex justify-center items-start gap-4">
        <div className="flex flex-col items-center">
          <h1 className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
            {hari}
          </h1>
          <span className="text-white font-medium">Hari</span>
        </div>
        <span className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
          :
        </span>
        <div className="flex flex-col items-center">
          <h1 className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
            {jam}
          </h1>
          <span className="text-white font-medium">Jam</span>
        </div>
        <span className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
          :
        </span>
        <div className="flex flex-col items-center">
          <h1 className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
            {menit}
          </h1>
          <span className="text-white font-medium">Menit</span>
        </div>
        <span className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
          :
        </span>
        <div className="flex flex-col items-center">
          <h1 className="text-5xl xl:text-8xl font-bold text-outline text-transparent">
            {detik}
          </h1>
          <span className="text-white font-medium">Detik</span>
        </div>
      </div>
      <div className="mt-8 xl:mt-16 flex justify-center">
        <Button variant="outline" className="bg-transparent" asChild>
          <Link href={`/acara/${data[0]?.id_event}`}>Detail Acara</Link>
        </Button>
      </div>
    </>
  );
}
