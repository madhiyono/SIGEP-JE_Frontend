// Components
import AuthHeader from "@/components/auth-header";
import LoginFormHandle from "./form-handle";

export default function LoginPage() {
  return (
    <section className="xl:h-screen grid grid-cols-1 xl:grid-cols-2">
      <AuthHeader title="Daftar" link="/auth/register" />

      {/* Left Side */}
      <div className="bg-[url('/images/bg-login.webp')] bg-cover bg-center">
        <div className="bg-black/30 backdrop-blur-[1.5px] w-full h-96 xl:h-screen flex items-end p-10">
          <div className="text-white">
            <p className="text-lg font-light">
              &quot;Aku bersyukur kepada Dia, yang menguatkan aku, yaitu Kristus
              Yesus, Tuhan kita, karena Ia menganggap aku setia dan
              mempercayakan pelayanan ini kepadaku&quot;
            </p>
            <span className="text-sm font-semibold italic">
              1 Timotius 1:12
            </span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Masuk</h1>
            <p className="text-balance text-muted-foreground">
              Selamat Datang Kembali!
            </p>
          </div>
          <LoginFormHandle />
        </div>
      </div>
    </section>
  );
}
