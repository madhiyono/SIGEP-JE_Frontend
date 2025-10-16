import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { buttonVariants } from "../ui/button";

export default function LandingLayananSection() {
  return (
    <section
      id="layanan"
      className="relative bg-amber-200 px-8 xl:px-16 pt-72 xl:pt-48 pb-32"
    >
      <div className="text-center">
        <span className="text-sm font-medium italic text-gray-600">
          Dapatkan Layanan Kami Secara Online
        </span>
        <h1 className="text-3xl font-extrabold text-amber-700">Layanan Kami</h1>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:mt-12 xl:px-40">
        <div className="mt-16 flex flex-col gap-8">
          <Link
            href="/layanan/pernikahan"
            className="hover:scale-105 ease-linear duration-150"
          >
            <Card className="shadow-lg border-none">
              <CardHeader className="flex justify-center items-center">
                <div className="rounded-full bg-blue-400 p-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    viewBox="0 0 640 512"
                  >
                    <path
                      fill="currentColor"
                      d="M344 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V48H264c-13.3 0-24 10.7-24 24s10.7 24 24 24h32v46.4L183.3 210c-14.5 8.7-23.3 24.3-23.3 41.2V512h96V416c0-35.3 28.7-64 64-64s64 28.7 64 64v96h96V251.2c0-16.9-8.8-32.5-23.3-41.2L344 142.4V96h32c13.3 0 24-10.7 24-24s-10.7-24-24-24H344V24zM24.9 330.3C9.5 338.8 0 354.9 0 372.4V464c0 26.5 21.5 48 48 48h80V273.6L24.9 330.3zM592 512c26.5 0 48-21.5 48-48V372.4c0-17.5-9.5-33.6-24.9-42.1L512 273.6V512h80z"
                    />
                  </svg>
                </div>
                <CardTitle className="pt-4 font-bold text-xl">
                  Pernikahan
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-gray-500">
                <p>
                  Janganlah kamu berhutang apa-apa kepada siapa pun juga, tetapi
                  hendaklah kamu saling mengasihi. Sebab barangsiapa mengasihi
                  sesamanya manusia, ia sudah memenuhi hukum Taurat.
                </p>
                <span className="font-bold">Roma 13:8</span>
              </CardContent>
            </Card>
          </Link>
          <Link
            href="/layanan/baptis"
            className="hover:scale-105 ease-linear duration-150"
          >
            <Card className="shadow-lg border-none">
              <CardHeader className="flex justify-center items-center">
                <div className="rounded-full bg-yellow-400 p-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d="M96 0C43 0 0 43 0 96V416c0 53 43 96 96 96H384h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V384c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32H384 96zm0 384H352v64H96c-17.7 0-32-14.3-32-32s14.3-32 32-32zM208 80c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v48h48c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272V304c0 8.8-7.2 16-16 16H224c-8.8 0-16-7.2-16-16V192H160c-8.8 0-16-7.2-16-16V144c0-8.8 7.2-16 16-16h48V80z"
                    />
                  </svg>
                </div>
                <CardTitle className="pt-4 font-bold text-xl">
                  Pembaptisan Air
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-gray-500">
                <p>
                  Pada waktu itu Dia telah menyelamatkan kita, bukan karena
                  perbuatan baik yang telah kita lakukan, tetapi karena
                  rahmat-Nya oleh permandian kelahiran kembali dan oleh
                  pembaharuan yang dikerjakan oleh Roh Kudus
                </p>
                <span className="font-bold">Titus 3:5</span>
              </CardContent>
            </Card>
          </Link>
        </div>
        <div className="flex flex-col gap-8">
          <Link
            href="/layanan/penyerahan-anak"
            className="hover:scale-105 ease-linear duration-150"
          >
            <Card className="shadow-lg border-none">
              <CardHeader className="flex justify-center items-center">
                <div className="rounded-full bg-red-400 p-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    viewBox="0 0 640 512"
                  >
                    <path
                      fill="currentColor"
                      d="M351.2 4.8c3.2-2 6.6-3.3 10-4.1c4.7-1 9.6-.9 14.1 .1c7.7 1.8 14.8 6.5 19.4 13.6L514.6 194.2c8.8 13.1 13.4 28.6 13.4 44.4v73.5c0 6.9 4.4 13 10.9 15.2l79.2 26.4C631.2 358 640 370.2 640 384v96c0 9.9-4.6 19.3-12.5 25.4s-18.1 8.1-27.7 5.5L431 465.9c-56-14.9-95-65.7-95-123.7V224c0-17.7 14.3-32 32-32s32 14.3 32 32v80c0 8.8 7.2 16 16 16s16-7.2 16-16V219.1c0-7-1.8-13.8-5.3-19.8L340.3 48.1c-1.7-3-2.9-6.1-3.6-9.3c-1-4.7-1-9.6 .1-14.1c1.9-8 6.8-15.2 14.3-19.9zm-62.4 0c7.5 4.6 12.4 11.9 14.3 19.9c1.1 4.6 1.2 9.4 .1 14.1c-.7 3.2-1.9 6.3-3.6 9.3L213.3 199.3c-3.5 6-5.3 12.9-5.3 19.8V304c0 8.8 7.2 16 16 16s16-7.2 16-16V224c0-17.7 14.3-32 32-32s32 14.3 32 32V342.3c0 58-39 108.7-95 123.7l-168.7 45c-9.6 2.6-19.9 .5-27.7-5.5S0 490 0 480V384c0-13.8 8.8-26 21.9-30.4l79.2-26.4c6.5-2.2 10.9-8.3 10.9-15.2V238.5c0-15.8 4.7-31.2 13.4-44.4L245.2 14.5c4.6-7.1 11.7-11.8 19.4-13.6c4.6-1.1 9.4-1.2 14.1-.1c3.5 .8 6.9 2.1 10 4.1z"
                    />
                  </svg>
                </div>
                <CardTitle className="pt-4 font-bold text-xl">
                  Penyerahan Anak
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-gray-500">
                <p>
                  Ketika Yesus melihat hal itu, Ia marah dan berkata kepada
                  mereka: &quot;Biarkan anak-anak itu datang kepada-Ku, jangan
                  menghalang-halangi mereka, sebab orang-orang yang seperti
                  itulah yang empunya Kerajaan Allah&quot;.
                </p>
                <span className="font-bold">Markus 10:14</span>
              </CardContent>
            </Card>
          </Link>
          <Dialog>
            <DialogTrigger
              className="hover:scale-105 ease-linear duration-150 cursor-pointer"
              asChild
            >
              <Card className="shadow-lg border-none">
                <CardHeader className="flex justify-center items-center">
                  <div className="rounded-full bg-black p-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      viewBox="0 0 384 512"
                    >
                      <path
                        fill="currentColor"
                        d="M32 0C14.3 0 0 14.3 0 32S14.3 64 32 64V75c0 42.4 16.9 83.1 46.9 113.1L146.7 256 78.9 323.9C48.9 353.9 32 394.6 32 437v11c-17.7 0-32 14.3-32 32s14.3 32 32 32H64 320h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V437c0-42.4-16.9-83.1-46.9-113.1L237.3 256l67.9-67.9c30-30 46.9-70.7 46.9-113.1V64c17.7 0 32-14.3 32-32s-14.3-32-32-32H320 64 32zM96 75V64H288V75c0 25.5-10.1 49.9-28.1 67.9L192 210.7l-67.9-67.9C106.1 124.9 96 100.4 96 75z"
                      />
                    </svg>
                  </div>
                  <CardTitle className="pt-4 font-bold text-xl">
                    Kematian
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center text-gray-500">
                  <p>
                    Jawab Yesus: &quot;Akulah kebangkitan dan hidup; barangsiapa
                    percaya kepada-Ku, ia akan hidup walaupun ia sudah mati, dan
                    setiap orang yang hidup dan yang percaya kepada-Ku, tidak
                    akan mati selama-lamanya. Percayakah engkau akan hal
                    ini?&quot;
                  </p>
                  <span className="font-bold">Yohanes 11:25-26</span>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  Layanan Bagi Jemaat yang Meninggal Dunia
                </DialogTitle>
                <DialogDescription>
                  Shalom, terima kasih atas perhatian Anda. Layanan bagi jemaat
                  yang meninggal dunia saat ini hanya dapat diakses oleh
                  Pengurus Gereja. Kami mohon maaf atas ketidaknyamanan ini,
                  kami akan mengupdate layanan ini kedepannya. Silahkan hubungi
                  Pengurus Gereja kami melalui Whatsapp berikut ini.
                </DialogDescription>
                <DialogFooter>
                  <Link
                    href={process.env.NEXT_PUBLIC_WHATSAPP_URL || "#"}
                    className={buttonVariants()}
                  >
                    Whatsapp
                  </Link>
                </DialogFooter>
              </DialogHeader>
            </DialogContent>
          </Dialog>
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
          className="text-white fill-current"
          points="2560 0 2560 120 0 120"
        ></polygon>
      </svg>
    </section>
  );
}
