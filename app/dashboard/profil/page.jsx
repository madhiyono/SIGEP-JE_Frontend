// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FormAccount from "./form-account";
import { fetchAllPekerjaan, fetchProfile } from "@/lib/query-actions";
import FormDetailUser from "./form-detail-user";

export default async function ProfilPage() {
  const { data } = await fetchProfile();
  const resPekerjaan = await fetchAllPekerjaan();

  const dataPekerjaan = resPekerjaan.data.pekerjaan;

  return (
    <main>
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Pusat Akun</h1>
        <div className="">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Pusat Akun</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <Tabs defaultValue="account" className="mt-12 xl:px-64">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="account">Data Kredensial</TabsTrigger>
          <TabsTrigger value="detail-user">Detail Akun</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <FormAccount data={data.user} />
        </TabsContent>
        <TabsContent value="detail-user">
          <FormDetailUser data={data.user} pekerjaan={dataPekerjaan} />
        </TabsContent>
      </Tabs>
    </main>
  );
}
