import { fetchAllKategoriEvent } from "@/lib/query-actions";
import { ColumnKategoriEvent } from "./column-kategori-event";
import KategoriEventCreate from "./kategori-event-create";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import DataTableKategoriEvent from "./data-table-kategori-event";

export default async function AdminKategoriEvent() {
  const { data } = await fetchAllKategoriEvent();

  const DataKategoriEvent = data.kategoriEvent;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Kategori Acara</h1>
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
                <BreadcrumbLink href="/dashboard/admin/posts">
                  Postingan
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Kategori Acara</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <KategoriEventCreate />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableKategoriEvent
          columns={ColumnKategoriEvent}
          data={DataKategoriEvent}
        />
      </section>
    </main>
  );
}
