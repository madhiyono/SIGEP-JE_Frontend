import dynamic from "next/dynamic";

import { fetchAllKematian, fetchAllUsers } from "@/lib/query-actions";
import { ColumnKematian } from "./column-kematian";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const DataTableKematian = dynamic(() => import("./data-table-kematian"), {
  ssr: false,
});

export default async function AdminKematian() {
  const { data } = await fetchAllKematian();
  const userResponse = await fetchAllUsers();

  const DataKematian = data.kematian;
  const dataUser = userResponse.data.users;
  const dataUserFiltered = dataUser.filter((u) => u.role === "Pendeta");

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Jemaat Meninggal Dunia</h1>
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
                <BreadcrumbPage>Kematian</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableKematian
          columns={ColumnKematian}
          data={DataKematian}
          users={dataUser}
          pendeta={dataUserFiltered}
        />
      </section>
    </main>
  );
}
