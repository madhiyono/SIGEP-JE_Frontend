import Link from "next/link";
import { fetchAllEvents } from "@/lib/query-actions";
import { Button } from "@/components/ui/button";
import AcaraCountdown from "./acara-countdown";
import AcaraData from "./acara-data";

export default async function AcaraSection() {
  const { data } = await fetchAllEvents();
  let today, filteredData, popFilteredData;

  if (data.events.length > 0) {
    today = new Date();
    filteredData = data.events.filter(
      ({ datetime_mulai }) => new Date(datetime_mulai) > today
    );

    popFilteredData = [...filteredData];
    popFilteredData.shift();
  } else {
    filteredData = [];
    popFilteredData = [];
  }

  return (
    <>
      <section
        id="acara"
        className="relative bg-fixed bg-cover bg-center bg-[url('/images/bg-parallax.webp')]"
      >
        <div className="bg-black/50 backdrop-blur py-32 px-12 xl:px-32">
          <div className="text-white text-center italic flex flex-col items-center">
            <p className=" text-lg">
              Nyanyikanlah nyanyian baru bagi TUHAN, menyanyilah bagi TUHAN, hai
              segenap bumi! Menyanyilah bagi TUHAN, pujilah nama-Nya,
              kabarkanlah keselamatan yang dari pada-Nya dari hari ke hari
            </p>
            <span className="text-sm mt-2">Mazmur 96:1-2</span>
          </div>
          <div className="text-white flex flex-col items-center mt-16">
            <h1 className="text-4xl font-bold text-center">Acara Berikutnya</h1>
            <div className="mt-8">
              {filteredData.length > 0 ? (
                <AcaraCountdown data={filteredData} />
              ) : (
                <p className="text-lg font-bold">Belum ada acara.</p>
              )}
            </div>
          </div>
        </div>
        <svg
          className="absolute -bottom-0.5 overflow-hidden"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          version="1.1"
          viewBox="0 0 2560 120"
          x="0"
          y="0"
        >
          <polygon
            className="text-amber-200 fill-current"
            points="2560 0 2560 120 0 120"
          ></polygon>
        </svg>
      </section>
      <section className="bg-amber-200 pt-32 px-8 xl:px-32">
        <div className="relative text-center">
          <span className="text-sm font-medium italic text-gray-600">
            Bersatu dalam Roh Kudus
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Acara Berikutnya
          </h1>
          <Button
            className="xl:absolute xl:top-4 xl:right-0 bg-amber-600 hover:bg-amber-700 mt-4 xl:mt-0"
            asChild
          >
            <Link href="/acara">Lihat Lainnya</Link>
          </Button>
        </div>
        {popFilteredData.length > 0 ? (
          <AcaraData data={popFilteredData} countData={filteredData} />
        ) : (
          <div className="text-center mt-12">
            <p className="text-lg font-bold">Belum ada acara berikutnya.</p>
          </div>
        )}
      </section>
    </>
  );
}
