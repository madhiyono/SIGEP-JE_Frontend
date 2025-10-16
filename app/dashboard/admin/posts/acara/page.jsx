import { fetchAllEvents, fetchAllKategoriEvent } from "@/lib/query-actions";
import { ColumnEvents } from "./column-events";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import EventsCreate from "./events-create";
import DataTableEvents from "./data-table-events";

export default async function AdminAcara() {
  const { data } = await fetchAllEvents();
  const responseKategoriEvent = await fetchAllKategoriEvent();

  const DataEvents = data.events;
  const DataKategoriEvent = responseKategoriEvent.data.kategoriEvent;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Acara</h1>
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
                <BreadcrumbPage>Acara</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <EventsCreate kategori={DataKategoriEvent} />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableEvents columns={ColumnEvents} data={DataEvents} />
      </section>
    </main>
  );
}
