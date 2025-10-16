import Image from "next/image";

// Lucide Icons
import { AtSign, Landmark, MapPinned, Phone } from "lucide-react";

// Components
import { Button } from "@/components/ui/button";
import LandingCarousel from "@/components/landing-carousel";
import AcaraSection from "@/components/landing-sections/acara-section/acara-section";
import LandingActivitySection from "@/components/landing-sections/landing-activity-section";
import LandingLayananSection from "@/components/landing-sections/landing-layanan-section";
import PengumumanSection from "@/components/landing-sections/pengumuman-section/pengumuman-section";
import RenunganSection from "@/components/landing-sections/renungan-section/renungan-section";

export default function LandingPage() {
  return (
    <main id="beranda">
      <LandingCarousel />
      <section className="absolute top-48 w-full flex flex-col justify-center items-center">
        <h1 className="text-6xl xl:text-9xl font-bold text-white uppercase tracking-widest">
          Yesus
        </h1>
        <p className="text-base xl:text-lg font-medium text-white xl:max-w-[30rem] max-w-[20rem] text-center mt-8">
          Tuhan, aku cinta pada rumah kediaman-Mu dan pada tempat kemuliaan-Mu
          bersemayam.
        </p>
        <span className="text-sm font-semibold text-white">Mazmur 19:8</span>
      </section>

      <LandingActivitySection />

      <LandingLayananSection />

      <PengumumanSection />

      <AcaraSection />

      <RenunganSection />

      {/* Section About */}
      <section id="tentang_kami" className="py-32">
        <section className="px-16 grid grid-cols-1 xl:grid-cols-2 items-center">
          <div className="px-8 xl:px-24">
            <Image
              src="/images/bg-donasi.webp"
              height={1280}
              width={853}
              alt="Donasi"
              className="object-cover aspect-[2/3] rounded-xl shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-end mt-8 xl:mt-0">
            <div className="xl:text-end">
              <span className="text-sm font-medium italic text-gray-600">
                Perpuluhan
              </span>
              <h1 className="text-3xl font-extrabold text-amber-700">
                Donasi Sekarang
              </h1>
            </div>
            <p className="xl:text-end mt-4">
              Bawalah seluruh persembahan persepuluhan itu ke dalam rumah
              perbendaharaan, supaya ada persediaan makanan di rumah-Ku dan
              ujilah Aku, firman TUHAN semesta alam, apakah Aku tidak membukakan
              bagimu tingkap-tingkap langit dan mencurahkan berkat kepadamu
              sampai berkelimpahan.
            </p>
            <span className="xl:text-end text-sm font-bold">Maleakhi 3:10</span>
            <div className="inline-flex justify-end">
              {/* <Button className="mt-16">Donasi</Button> */}
              <div className="flex items-center gap-4 mt-8 xl:mt-16">
                <div className="p-2 rounded-full bg-amber-500">
                  <Landmark className="h-4 w-4" />
                </div>
                <span className="font-semibold">
                  Bank Kalbar: 5225020444
                  <br />
                  (GEREJA PANTEKOSTA EL SHADAY)
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="p-16 grid grid-cols-1 xl:grid-cols-[400px_minmax(600px,_1fr)] items-center">
          <div className="px-8 xl:px-24 xl:order-last">
            <Image
              src="/images/bg-pendeta.webp"
              height={1280}
              width={853}
              alt="Donasi"
              className="object-cover aspect-video rounded-xl shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-start mt-8 xl:mt-0">
            <div>
              <span className="text-sm font-medium italic text-gray-600">
                Dimana Menemukan Kami
              </span>
              <h1 className="text-3xl font-extrabold text-amber-700">
                Gembala Kami
              </h1>
            </div>
            <p className="mt-4">
              Selamat Datang dan Selamat Beribadah, Kasih Tuhan Menyertai Kita
              Semua.
            </p>
            <h2 className="mt-8 xl:mt-12 text-2xl font-bold">Pdt. Nurdin M.</h2>
            <span className="text-sm">Gembala</span>
          </div>
        </section>
        <section className="px-16 grid grid-cols-1 xl:grid-cols-[minmax(600px,_1fr)_400px] items-center">
          <div className="px-8 xl:px-24">
            <Image
              src="/images/bg-gedung.webp"
              height={1280}
              width={853}
              alt="Donasi"
              className="object-cover aspect-video rounded-xl shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-start mt-8 xl:mt-0">
            <div>
              <span className="text-sm font-medium italic text-gray-600">
                Dimana Menemukan Kami
              </span>
              <h1 className="text-3xl font-extrabold text-amber-700">
                Temui Kami
              </h1>
            </div>
            <h3 className="mt-4 text-xl font-bold">
              Gereja Pantekosta di Indonesia - Jemaat El-Shaddai
            </h3>
            <div className="flex items-center gap-4 mt-8">
              <div className="p-2 rounded-full bg-amber-500">
                <Phone className="h-4 w-4" />
              </div>
              <span className="font-semibold">+628 1257 16234</span>
            </div>
            <div className="flex items-center gap-4 my-2">
              <div className="p-2 rounded-full bg-amber-500">
                <MapPinned className="h-4 w-4" />
              </div>
              <span className="font-semibold">
                Jl. Sungai Kunyit Dalam, Sungai Kunyit Hulu, Sungai Kunyit, Kab.
                Mempawah, Kalimantan Barat 78371
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-full bg-amber-500">
                <AtSign className="h-4 w-4" />
              </div>
              <span className="font-semibold">gpdibangkam@gmail.com</span>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
