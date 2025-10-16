import { fetchAllPekerjaan } from "@/lib/query-actions";
import { ColumnPekerjaan } from "./column-pekerjaan";
import PekerjaanCreate from "./pekerjaan-create";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import DataTablePekerjaan from "./data-table-pekerjaan";

export default async function AdminPekerjaan() {
  const { data } = await fetchAllPekerjaan();

  const DataPekerjaan = data.pekerjaan;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Jenis Pekerjaan</h1>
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
                <BreadcrumbLink href="/dashboard/admin/pengguna">
                  Pengguna
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Jenis Pekerjaan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <PekerjaanCreate />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTablePekerjaan columns={ColumnPekerjaan} data={DataPekerjaan} />
      </section>
    </main>
  );
}
