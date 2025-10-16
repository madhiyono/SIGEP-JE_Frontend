import { fetchAllFaq, fetchAllGroupFaq } from "@/lib/query-actions";
import { ColumnFAQ } from "./column-faq";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import FAQCreate from "./faq-create";
import DataTableFAQ from "./data-table-faq";

export default async function AdminFAQ() {
  const { data } = await fetchAllFaq();
  const responseGroupFaq = await fetchAllGroupFaq();

  const DataFAQ = data.faq;
  const DataGroupFaq = responseGroupFaq.data.groupFaq;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data FAQ</h1>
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
                <BreadcrumbPage>FAQ</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <FAQCreate group={DataGroupFaq} />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTableFAQ columns={ColumnFAQ} data={DataFAQ} />
      </section>
    </main>
  );
}
