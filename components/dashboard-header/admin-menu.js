export const AdminMenu = [
  {
    title: "Beranda",
    type: "",
    href: "/dashboard/admin",
  },
  {
    title: "Postingan",
    type: "dropdown",
    parentHref: "/dashboard/admin/posts",
    list: [
      {
        title: "Postingan",
        href: "/dashboard/admin/posts",
      },
      {
        title: "Kategori Acara",
        href: "/dashboard/admin/posts/kategori-event",
      },
      {
        title: "Acara",
        href: "/dashboard/admin/posts/acara",
      },
    ],
  },
  {
    title: "Pengguna",
    type: "dropdown",
    parentHref: "/dashboard/admin/pengguna",
    list: [
      {
        title: "Data Pengguna",
        href: "/dashboard/admin/pengguna",
      },
      {
        title: "Data Jenis Pekerjaan",
        href: "/dashboard/admin/pengguna/jenis-pekerjaan",
      },
    ],
  },
  {
    title: "Layanan",
    type: "dropdown",
    parentHref: "/dashboard/admin/layanan",
    list: [
      {
        title: "Data Penyerahan Anak",
        href: "/dashboard/admin/layanan/penyerahan-anak",
      },
      {
        title: "Data Baptis",
        href: "/dashboard/admin/layanan/baptis",
      },
      {
        title: "Data Pernikahan",
        href: "/dashboard/admin/layanan/pernikahan",
      },
      {
        title: "Data Kematian",
        href: "/dashboard/admin/layanan/kematian",
      },
    ],
  },
  {
    title: "Laporan",
    type: "",
    href: "/dashboard/admin/laporan",
  },
  {
    title: "Lainnya",
    type: "dropdown",
    parentHref: "/dashboard/admin/lain",
    list: [
      {
        title: "Data Keuangan",
        href: "/dashboard/admin/lain/keuangan",
      },
      {
        title: "Data Inventaris",
        href: "/dashboard/admin/lain/inventaris",
      },
      {
        title: "Kategori FAQ",
        href: "/dashboard/admin/lain/kategori-faq",
      },
      {
        title: "Data FAQ",
        href: "/dashboard/admin/lain/faq",
      },
    ],
  },
];
