// Components
import { cookies } from "next/headers";
import VerifyFormHandle from "./form-handle";

export default function VerifyPage({ params }) {
  const param = params.token;
  const email = cookies().get("email");

  return (
    <section className="xl:h-screen grid grid-cols-1 xl:grid-cols-2">
      {/* Left Side */}
      <div className="bg-[url('/images/bg-verify.webp')] bg-cover bg-center">
        <div className="bg-black/30 backdrop-blur-[1.5px] w-full h-96 xl:h-screen flex items-end p-10">
          <div className="text-white">
            <p className="text-lg font-light">
              &quot;Sebab Tuhan, Dia sendiri akan berjalan didepanmu, Dia
              sendiri akan menyertai engkau, Dia tidak akan membiarkan engkau
              dan tidak akan meninggalkan engkau; janganlah takut dan janganlah
              patah hati&quot;
            </p>
            <span className="text-sm font-semibold italic">Ulangan 31:8</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Verifikasi</h1>
            <p className="text-balance text-muted-foreground">
              Kode OTP Telah Dikirim ke Email: {email.value}
            </p>
          </div>
          <VerifyFormHandle token={param} />
        </div>
      </div>
    </section>
  );
}
