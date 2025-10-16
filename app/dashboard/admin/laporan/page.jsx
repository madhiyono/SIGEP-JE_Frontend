import dynamic from "next/dynamic";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { fetchAllUsers } from "@/lib/query-actions";
import { Input } from "@/components/ui/input";
const LaporanPivottable = dynamic(() => import("./laporan-pivottable"), {
  ssr: false,
});

export default async function AdminLaporan() {
  const { data } = await fetchAllUsers();

  const mappingData = data.users.map((u) => {
    return {
      "Nama Lengkap": u.nama_lengkap,
      "Jenis Kelamin": u.jenis_kelamin,
      "Tempat Lahir": u.tempat_lahir,
      "Tanggal Lahir": u.tanggal_lahir,
      Role: u.role,
      Provinsi: u.detail_user?.provinsi,
      "Kota / Kabupaten": u.detail_user?.kota_kabupaten,
      Kecamatan: u.detail_user?.kecamatan,
      Kelurahan: u.detail_user?.kelurahan,
      "Asal Gereja": u.detail_user?.asal_gereja,
      Pendidikan: u.detail_user?.pendidikan,
      Pekerjaan: u.detail_user?.pekerjaan
        ? u.detail_user?.pekerjaan.nama_pekerjaan
        : null,
    };
  });

  return (
    <main>
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dynamic Report (Pivottable)</h1>
        <div className="flex items-center gap-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard/admin">
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Laporan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <section className="mt-12 px-16">
        <Input
          className="text-xl h-12 text-center font-bold mb-6"
          placeholder="Judul Laporan"
        />
        <LaporanPivottable data={mappingData} />
      </section>
    </main>
  );
}
