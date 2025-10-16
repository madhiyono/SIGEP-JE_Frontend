import { fetchLayanan } from "@/lib/query-actions";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import BaptisUserCard from "./baptis-user-card";
import PenyerahanAnakUserCard from "./penyerahan-anak-user-card";
import PernikahanUserCard from "./pernikahan-user-card";

export default async function UserLayanan() {
  const { data } = await fetchLayanan();

  const dataLayanan = data.layanan;

  return (
    <main>
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Riwayat Layanan</h1>
        <div className="">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Layanan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <section className="mt-6">
        {Object.keys(dataLayanan).map((key) => {
          if (key === "baptis") {
            return (
              <section key={key} className="my-12 space-y-6">
                <h1 className="text-xl font-bold text-center">
                  Layanan Baptis
                </h1>
                <div className="space-y-4 xl:px-60">
                  {dataLayanan[key].map((d) => (
                    <BaptisUserCard key={d.id_baptis} d={d} />
                  ))}
                </div>
              </section>
            );
          } else if (key === "pernikahan") {
            return (
              <section key={key} className="my-12 space-y-6">
                <h1 className="text-xl font-bold text-center">
                  Layanan Pernikahan
                </h1>
                <div className="space-y-4 xl:px-60">
                  {dataLayanan[key].map((d) => (
                    <PernikahanUserCard key={d.id_detail_pernikahan} d={d} />
                  ))}
                </div>
              </section>
            );
          } else if (key === "penyerahanAnak") {
            return (
              <section key={key} className="my-12 space-y-6">
                <h1 className="text-xl font-bold text-center">
                  Layanan Penyerahan Anak
                </h1>
                <div className="space-y-4 xl:px-60">
                  {dataLayanan[key].map((d) => (
                    <PenyerahanAnakUserCard key={d.id_penyerahan_anak} d={d} />
                  ))}
                </div>
              </section>
            );
          }
        })}
      </section>
    </main>
  );
}
