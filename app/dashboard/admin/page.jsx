import {
  Bird,
  BookCopy,
  Church,
  Package,
  Ribbon,
  SquareUser,
  Users,
  WalletMinimal,
} from "lucide-react";

import { fetchAdminDashboardData } from "@/lib/query-actions";
import { cn } from "@/lib/utils";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminPage() {
  const { data } = await fetchAdminDashboardData();

  const countData = data.adminDashboardData;
  const countKeuangan = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(countData.totalKeuangan);
  return (
    <main>
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12">
        <h4 className="text-xl font-bold mb-2">Data Umum Gereja</h4>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card x-chunk="admin-page-chunk-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Jumlah Jemaat
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalJemaat} Orang
              </div>
            </CardContent>
          </Card>
          <Card x-chunk="admin-page-chunk-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Jumlah Pendeta
              </CardTitle>
              <SquareUser className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalPendeta} Orang
              </div>
            </CardContent>
          </Card>
          <Card x-chunk="admin-page-chunk-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Keuangan</CardTitle>
              <WalletMinimal className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div
                className={cn(
                  "text-2xl font-bold",
                  countData.totalKeuangan < 0
                    ? "text-rose-700"
                    : "text-emerald-700"
                )}
              >
                {countKeuangan}
              </div>
            </CardContent>
          </Card>
          <Card x-chunk="admin-page-chunk-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inventaris</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalInventaris} Barang
              </div>
            </CardContent>
          </Card>
        </div>
        <h4 className="text-xl font-bold mt-8 mb-2">Data Layanan Gereja</h4>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card x-chunk="admin-page-chunk-4">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Baptis</CardTitle>
              <BookCopy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalBaptis} Layanan
              </div>
            </CardContent>
          </Card>
          <Card x-chunk="admin-page-chunk-5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Penyerahan Anak
              </CardTitle>
              <Church className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalPenyerahanAnak} Layanan
              </div>
            </CardContent>
          </Card>
          <Card x-chunk="admin-page-chunk-6">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pernikahan</CardTitle>
              <Bird className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalPernikahan} Layanan
              </div>
            </CardContent>
          </Card>
          <Card x-chunk="admin-page-chunk-7">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Kematian</CardTitle>
              <Ribbon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countData.totalKematian} Layanan
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
