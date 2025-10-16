import dynamic from "next/dynamic";

import { fetchAllKeuangan } from "@/lib/query-actions";
import { ColumnKeuangan } from "./column-keuangan";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const KeuanganCreate = dynamic(() => import("./keuangan-create"), {
  ssr: false,
});
import DataTableKeuangan from "./data-table-keuangan";

export default async function AdminKeuangan() {
  const { data } = await fetchAllKeuangan();

  const DataKeuangan = data.keuangan;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Keuangan</h1>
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
                <BreadcrumbPage>Lainnya</BreadcrumbPage>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Keuangan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <KeuanganCreate />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableKeuangan columns={ColumnKeuangan} data={DataKeuangan} />
      </section>
    </main>
  );
}
