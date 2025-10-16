// Components
import AuthHeader from "@/components/auth-header";
import RegisterFormHandle from "./form-handle";

export default function RegisterPage() {
  return (
    <section className="h-screen grid grid-cols-1 xl:grid-cols-2">
      <AuthHeader title="Masuk" link="/auth/login" />

      {/* Left Side */}
      <div className="bg-[url('/images/bg-register.webp')] bg-cover bg-center">
        <div className="bg-black/30 backdrop-blur-[1.5px] w-full h-[30rem] xl:h-screen flex items-end p-10">
          <div className="text-white">
            <p className="text-lg font-light">
              &quot;Janganlah hendaknya kamu kuatir tentang apa pun juga, tetapi
              nyatakanlah dalam segala hal keinginanmu kepada Allah dalam doa
              dan permohonan dengan ucapan syukur. Damai sejahtera Allah, yang
              melampaui segala akal, akan memelihara hati dan pikiranmu dalam
              Kristus Yesus.&quot;
            </p>
            <span className="text-sm font-semibold italic">Filipi 4:6-7</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Buat Sebuah Akun</h1>
            <p className="text-balance text-muted-foreground">
              Selamat Datang di Gereja Kami!
            </p>
          </div>
          <RegisterFormHandle />
          <div className="mt-4 text-center text-sm">
            Dengan klik daftar, Anda menyetujui Ketentuan Layanan dan Kebijakan
            Privasi kami.
          </div>
        </div>
      </div>
    </section>
  );
}
