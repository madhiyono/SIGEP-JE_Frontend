import { cookies } from "next/headers";

import jwt from "jsonwebtoken";
import { fetchAllUsers } from "@/lib/query-actions";
import { ColumnPengguna } from "./column-pengguna";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import DataTablePengguna from "./data-table-pengguna";

export default async function AdminPengguna() {
  const { data } = await fetchAllUsers();
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  const DataPengguna = data.users.filter((u) => u.id_user !== id_user);

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Pengguna</h1>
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
                <BreadcrumbPage>Pengguna</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTablePengguna columns={ColumnPengguna} data={DataPengguna} />
      </section>
    </main>
  );
}
