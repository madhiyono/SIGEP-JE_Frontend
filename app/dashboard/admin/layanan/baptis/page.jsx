import dynamic from "next/dynamic";

import { fetchAllBaptis, fetchAllUsers } from "@/lib/query-actions";
import { ColumnBaptis } from "./column-baptis";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const DataTableBaptis = dynamic(() => import("./data-table-baptis"), {
  ssr: false,
});

export default async function AdminBaptis() {
  const { data } = await fetchAllBaptis();
  const userResponse = await fetchAllUsers();

  const DataBaptis = data.baptis;
  const dataUserFiltered = userResponse.data.users.filter(
    (u) => u.role === "Pendeta"
  );

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Baptis</h1>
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
                <BreadcrumbPage>Baptis</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableBaptis
          columns={ColumnBaptis}
          data={DataBaptis}
          user={dataUserFiltered}
        />
      </section>
    </main>
  );
}
