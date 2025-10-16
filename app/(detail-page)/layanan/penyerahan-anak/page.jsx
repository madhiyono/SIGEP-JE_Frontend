import { cookies } from "next/headers";

import jwt from "jsonwebtoken";
import { fetchAllUsers } from "@/lib/query-actions";

// Components
import PostHeader from "@/components/post-header/post-header";
import FormPenyerahanAnak from "./form-penyerahan-anak";

export const dynamic = "force-dynamic";

export default async function PenyerahanAnakPage() {
  const { data } = await fetchAllUsers();
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  const dataUserFiltered = data.users.filter(
    (u) => u.id_user !== id_user && u.role !== "Pendeta"
  );
  const selfData = data.users.filter((u) => u.id_user === id_user);

  return (
    <>
      <PostHeader title="Layanan Penyerahan Anak" />
      <section className="px-8 xl:px-64 py-16">
        <div className="text-center mb-16">
          <span className="text-sm font-medium italic text-gray-600">
            Biarkan anak-anak datang kepada-Ku, dan jangan menghalangi mereka,
            karena orang-orang yang seperti itulah yang memiliki Kerajaan Allah
          </span>
          <h1 className="text-3xl font-extrabold text-amber-700">
            Formulir Pendaftaran Penyerahan Anak
          </h1>
        </div>

        <FormPenyerahanAnak users={dataUserFiltered} self={selfData} />
      </section>
    </>
  );
}
