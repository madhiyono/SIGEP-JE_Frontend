import dynamic from "next/dynamic";

import { fetchAllPenyerahanAnak, fetchAllUsers } from "@/lib/query-actions";
import { ColumnPenyerahanAnak } from "./column-penyerahan-anak";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const DataTablePenyerahanAnak = dynamic(
  () => import("./data-table-penyerahan-anak"),
  {
    ssr: false,
  }
);

export default async function AdminPenyerahanAnak() {
  const { data } = await fetchAllPenyerahanAnak();
  const userResponse = await fetchAllUsers();

  const DataPenyerahanAnak = data.penyerahanAnak;
  const dataUserFiltered = userResponse.data.users.filter(
    (u) => u.role === "Pendeta"
  );

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Penyerahan Anak</h1>
        <div className="flex flex-col xl:flex-row xl:items-center gap-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard/admin">
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Layanan</BreadcrumbPage>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Penyerahan Anak</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTablePenyerahanAnak
          columns={ColumnPenyerahanAnak}
          data={DataPenyerahanAnak}
          user={dataUserFiltered}
        />
      </section>
    </main>
  );
}
