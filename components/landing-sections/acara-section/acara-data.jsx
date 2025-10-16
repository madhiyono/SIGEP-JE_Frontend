"use client";

import { useEffect, useState } from "react";

// Library
import {
  dateGetDate,
  dateGetDay,
  dateGetMonth,
  dateGetYear,
} from "@/lib/helps";

// Components
import EventCard from "@/components/event-card";

export default function AcaraData({ data, countData }) {
  const [stateTime, setStateTime] = useState(
    new Date(countData[0]?.datetime_mulai)
  );
  const [showData, setShowData] = useState(data.slice(0, 3));

  useEffect(() => {
    const updateTime = setInterval(() => {
      const now = new Date();
      const distance = stateTime - now;

      if (distance < 0) {
        clearInterval(updateTime);
        data.shift();
        countData.shift();
        setShowData(data);
        setStateTime(new Date(countData[0]?.datetime_mulai));
      }
    }, 1000);

    return () => {
      clearInterval(updateTime);
    };
  }, [countData, data, stateTime]);

  return (
    <div className="grid grid-cols-1 gap-8 mt-12 px-8">
      {showData.map((event) => {
        return (
          <EventCard
            key={event.id_event}
            id={event.id_event}
            hari={dateGetDay(event.datetime_mulai)}
            tanggal={dateGetDate(event.datetime_mulai)}
            bulan={dateGetMonth(event.datetime_mulai)}
            tahun={dateGetYear(event.datetime_mulai)}
            title={event.nama_event}
            lokasi={event.lokasi}
            type={event.jenis_event}
            jenis={event.kategori_event.kategori_event}
          />
        );
      })}
    </div>
  );
}
