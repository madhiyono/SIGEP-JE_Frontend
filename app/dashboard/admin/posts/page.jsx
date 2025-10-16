import dynamic from "next/dynamic";

import { fetchAllPostsWithoutJenis } from "@/lib/query-actions";
import { ColumnPosts } from "./column-posts";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const PostsCreate = dynamic(() => import("./posts-create"), {
  ssr: false,
});
import DataTablePosts from "./data-table-posts";

export default async function AdminPosts() {
  const { data } = await fetchAllPostsWithoutJenis();

  const DataPosts = data.allPosts;

  return (
    <main>
      <header className="flex justify-between items-center gap-4 xl:gap-0">
        <h1 className="text-3xl font-bold">Data Postingan</h1>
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
                <BreadcrumbPage>Postingan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <PostsCreate />
        </div>
      </header>
      <section className="mt-12 px-2 xl:px-16">
        <DataTablePosts columns={ColumnPosts} data={DataPosts} />
      </section>
    </main>
  );
}
