import { fetchAllInventaris } from "@/lib/query-actions";
import { ColumnInventaris } from "./column-inventaris";
import InventarisCreate from "./inventaris-create";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import DataTableInventaris from "./data-table-inventaris";

export default async function AdminInventaris() {
  const { data } = await fetchAllInventaris();

  const DataInventaris = data.inventaris;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Inventaris</h1>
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
                <BreadcrumbPage>Inventaris</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <InventarisCreate />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableInventaris columns={ColumnInventaris} data={DataInventaris} />
      </section>
    </main>
  );
}
