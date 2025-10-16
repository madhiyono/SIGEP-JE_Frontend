"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

// Library
import {
  dateGetDate,
  dateGetDay,
  dateGetMonth,
  dateGetYear,
} from "@/lib/helps";

// Components
import EventCard from "./event-card";

export default function EventList({ data }) {
  const searchParams = useSearchParams();
  const [showData, setShowData] = useState(data.events.slice(0, 5));
  const [currentPage, setCurrentPage] = useState();

  useEffect(() => {
    setCurrentPage(Number(searchParams.get("page") || 1));
    setShowData(data.events.slice(currentPage - 1, currentPage + 4));
  }, [currentPage, data, searchParams]);

  return (
    <>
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
    </>
  );
}
