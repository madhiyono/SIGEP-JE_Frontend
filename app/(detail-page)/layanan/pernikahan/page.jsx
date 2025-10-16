import { cookies } from "next/headers";

import jwt from "jsonwebtoken";
import { fetchAllPekerjaan, fetchAllUsers } from "@/lib/query-actions";

// Components
import PostHeader from "@/components/post-header/post-header";
import FormPernikahan from "./form-pernikahan";

export const dynamic = "force-dynamic";

export default async function PernikahanPage() {
  const { data } = await fetchAllUsers();
  const resPekerjaan = await fetchAllPekerjaan();

  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  const dataUserFiltered = data.users.filter(
    (u) => u.id_user !== id_user && u.role !== "Pendeta"
  );
  const selfData = data.users.filter((u) => u.id_user === id_user);
  const dataPekerjaan = resPekerjaan.data.pekerjaan;

  return (
    <>
      <PostHeader title="Layanan Pernikahan" />
      <section className="px-8 xl:px-64 py-16">
        <div className="text-center mb-16">
          <span className="text-sm font-medium italic text-gray-600">
            Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa
            yang telah dipersatukan Allah, tidak boleh diceraikan manusia
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Formulir Pendaftaran Pernikahan
          </h1>
        </div>

        <FormPernikahan
          users={dataUserFiltered}
          self={selfData}
          pekerjaan={dataPekerjaan}
        />
      </section>
    </>
  );
}
