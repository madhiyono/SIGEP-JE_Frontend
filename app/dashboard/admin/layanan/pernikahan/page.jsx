import dynamic from "next/dynamic";

import { fetchAllPernikahan, fetchAllUsers } from "@/lib/query-actions";
import { ColumnPernikahan } from "./column-pernikahan";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const DataTablePernikahan = dynamic(() => import("./data-table-pernikahan"), {
  ssr: false,
});

export default async function AdminPernikahan() {
  const { data } = await fetchAllPernikahan();
  const userResponse = await fetchAllUsers();

  const DataPernikahan = data.pernikahan;
  const dataUserFiltered = userResponse.data.users.filter(
    (u) => u.role === "Pendeta"
  );

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Pernikahan</h1>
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
                <BreadcrumbPage>Pernikahan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTablePernikahan
          columns={ColumnPernikahan}
          data={DataPernikahan}
          user={dataUserFiltered}
        />
      </section>
    </main>
  );
}
