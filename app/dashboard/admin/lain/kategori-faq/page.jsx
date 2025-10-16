import { fetchAllGroupFaq } from "@/lib/query-actions";
import { ColumnGroupFaq } from "./column-group-faq";
import GroupFaqCreate from "./group-faq-create";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import DataTableGroupFaq from "./data-table-group-faq";

export default async function AdminGroupFaq() {
  const { data } = await fetchAllGroupFaq();

  const DataGroupFaq = data.groupFaq;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Kategori FAQ</h1>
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
                <BreadcrumbPage>Kategori FAQ</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <GroupFaqCreate />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableGroupFaq columns={ColumnGroupFaq} data={DataGroupFaq} />
      </section>
    </main>
  );
}
