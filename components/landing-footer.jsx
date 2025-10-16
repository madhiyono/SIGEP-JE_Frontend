import Link from "next/link";
import Image from "next/image";

// Lucide Icons
import { Facebook as FbIcon, Instagram as IgIcon } from "lucide-react";

export default function LandingFooter() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-12">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-4">
          <span className="text-gray-300 font-semibold text-lg">
            GPdI El-Shaddai Bangkam
          </span>
          <p className="text-sm leading-relaxed">
            Mari datang beribadah, memuliakan nama Tuhan bersama-sama di GPdI
            El-Shaddai Bangkam. Kami menanti kehadiran Anda dan keluarga disini.
            <br />
            <br />
            <span className="font-semibold">
              Salam Kami,
              <br />
              Pengurus GPdI El-Shaddai Bangkam
            </span>
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="text-gray-300 font-semibold">Tautan Langsung</h4>
          <nav className="space-y-1 flex flex-col">
            <Link
              className="hover:text-gray-200 transition-colors"
              href="/pengumuman"
            >
              Kumpulan Pengumuman
            </Link>
            <Link
              className="hover:text-gray-200 transition-colors"
              href="/renungan"
            >
              Kumpulan Renungan
            </Link>
            <Link
              className="hover:text-gray-200 transition-colors"
              href="/acara"
            >
              Kumpulan Acara
            </Link>
            <Link
              className="hover:text-gray-200 transition-colors"
              href="/pertanyaan-umum"
            >
              Pertanyaan Umum
            </Link>
          </nav>
        </div>
        <div className="space-y-2">
          <Image
            width={48}
            height={12}
            src={"/images/GPdIBangkamLogo.png"}
            alt="Logo"
          />
          <h4 className="text-gray-300 font-semibold">Sosial Media</h4>
          <div className="flex space-x-4">
            <Link
              className="hover:text-gray-200 transition-colors"
              href={process.env.NEXT_PUBLIC_FB_URL}
            >
              <FbIcon className="h-5 w-5" />
            </Link>
            <Link
              className="hover:text-gray-200 transition-colors"
              href={process.env.NEXT_PUBLIC_IG_URL}
            >
              <IgIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="flex flex-col space-y-4">
          <Image
            width={80}
            height={80}
            src={"/images/SIGEPJELogo.png"}
            alt="Logo"
          />
          <Link href={process.env.NEXT_PUBLIC_ANDROID_DOWNLOAD_URL || "#"}>
            <Image
              className="hover:scale-110 hover:translate-x-2 hover:ring-2 hover:ring-zinc-100 hover:rounded transition-all ease-in-out delay-75 duration-300"
              width={140}
              height={30}
              src={"/images/android-download.png"}
              alt="Play Store"
            />
          </Link>
          <div className="space-y-2">
            <p className="text-sm">Build with 💖 by Lyyne Dev</p>
            <p className="text-sm">
              Sistem Informasi Gereja Pantekoska - Jemaat El-Shaddai (SIGEP-JE)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
