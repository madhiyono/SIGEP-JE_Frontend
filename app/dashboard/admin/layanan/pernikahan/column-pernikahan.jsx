"use client";

// Lucide Icons
import { ListCollapse } from "lucide-react";

// Library
import { dateFormatShort, dateOnlyFormat } from "@/lib/helps";

// Components
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import DataTableColumnHeader from "@/components/data-table/data-table-column-header";

export const ColumnPernikahan = [
  {
    id: "select",
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: "Mempelai Pria",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Mempelai Pria" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            {data.pria?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Email:</h6>
              <span className="text-sm">{data.pria?.email_user}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">{data.pria?.jenis_kelamin}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.pria?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.pria?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.pria.nama_lengkap,
  },
  {
    id: "Mempelai Wanita",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Mempelai Wanita" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            {data.wanita?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Email:</h6>
              <span className="text-sm">{data.wanita?.email_user}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">{data.wanita?.jenis_kelamin}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.wanita?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.wanita?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.wanita.nama_lengkap,
  },
  {
    id: "Orangtua Pria",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Orangtua Pria" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            <ListCollapse className="h-4 w-4" />
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] grid grid-cols-2 gap-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Nama Ayah:</h6>
              <span className="text-sm">{data.ayah_pria?.nama_lengkap}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Nama Ibu:</h6>
              <span className="text-sm">{data.ibu_pria?.nama_lengkap}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Tempat / Tanggal Lahir Ayah:
              </h6>
              <span className="text-sm">
                {data.ayah_pria?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.ayah_pria?.tanggal_lahir)}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Tempat / Tanggal Lahir Ibu:
              </h6>
              <span className="text-sm">
                {data.ibu_pria?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.ibu_pria?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
  },
  {
    id: "Orangtua Wanita",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Orangtua Wanita" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            <ListCollapse className="h-4 w-4" />
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] grid grid-cols-2 gap-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Nama Ayah:</h6>
              <span className="text-sm">{data.ayah_wanita?.nama_lengkap}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Nama Ibu:</h6>
              <span className="text-sm">{data.ibu_wanita?.nama_lengkap}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Tempat / Tanggal Lahir Ayah:
              </h6>
              <span className="text-sm">
                {data.ayah_wanita?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.ayah_wanita?.tanggal_lahir)}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Tempat / Tanggal Lahir Ibu:
              </h6>
              <span className="text-sm">
                {data.ibu_wanita?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.ibu_wanita?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
  },
  {
    id: "Saksi",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Saksi" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            <ListCollapse className="h-4 w-4" />
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] grid grid-cols-2 gap-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Nama Saksi Pertama:</h6>
              <span className="text-sm">
                {data.detail_pernikahan?.nama_saksi_a}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Nama Saksi Kedua:</h6>
              <span className="text-sm">
                {data.detail_pernikahan?.nama_saksi_b}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Gereja Saksi Pertama:</h6>
              <span className="text-sm">
                {data.detail_pernikahan?.gereja_saksi_a}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Gereja Saksi Kedua:</h6>
              <span className="text-sm">
                {data.detail_pernikahan?.gereja_saksi_b}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Pekerjaan Saksi Pertama:
              </h6>
              <span className="text-sm">
                {data.detail_pernikahan?.pekerjaan_saksi_a?.nama_pekerjaan}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Pekerjaan Saksi Kedua:</h6>
              <span className="text-sm">
                {data.detail_pernikahan?.pekerjaan_saksi_b?.nama_pekerjaan}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Tempat / Tanggal Lahir Saksi Pertama:
              </h6>
              <span className="text-sm">
                {data.detail_pernikahan?.tempat_lahir_saksi_a}
                {", "}
                {dateOnlyFormat(data.detail_pernikahan?.tanggal_lahir_saksi_a)}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">
                Tempat / Tanggal Lahir Saksi Kedua:
              </h6>
              <span className="text-sm">
                {data.detail_pernikahan?.tempat_lahir_saksi_b}
                {", "}
                {dateOnlyFormat(data.detail_pernikahan?.tanggal_lahir_saksi_b)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
  },
  {
    id: "Detail Pernikahan",
    header: ({ column }) => {
      return (
        <DataTableColumnHeader column={column} title="Detail Pernikahan" />
      );
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            <ListCollapse className="h-4 w-4" />
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Waktu Catatan Sipil:</h6>
                <span className="text-sm">
                  {dateFormatShort(
                    data.detail_pernikahan?.datetime_catatan_sipil
                  )}
                </span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Lokasi Catatan Sipil:</h6>
                <span className="text-sm">
                  {data.detail_pernikahan?.lokasi_catatan_sipil}
                </span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">
                  Nama Petugas Catatan Sipil:
                </h6>
                <span className="text-sm">
                  {data.detail_pernikahan?.petugas_catatan_sipil}
                </span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Waktu Pemberkatan:</h6>
                <span className="text-sm">
                  {dateFormatShort(data.datetime_nikah)}
                </span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Gereja Pemberkatan:</h6>
                <span className="text-sm">
                  {dateFormatShort(data.gereja_nikah)}
                </span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Pendeta:</h6>
                <span className="text-sm">{data.pendeta?.nama_lengkap}</span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Sertifikat ID:</h6>
                <span className="text-sm">
                  {data.sertifikat?.unique_id
                    ? data.sertifikat?.unique_id
                    : "Belum Upload Sertifikat"}
                </span>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
  },
  {
    accessorKey: "status",
    id: "Status",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Status" />;
    },
    cell: ({ row }) => {
      const status = row.getValue("Status");
      if (status === "BelumProses") {
        return <Badge className="bg-gray-500">Belum Proses</Badge>;
      } else if (status === "Proses") {
        return <Badge className="bg-cyan-500">Proses</Badge>;
      } else if (status === "Selesai") {
        return <Badge className="bg-emerald-500">Selesai</Badge>;
      } else {
        return <Badge className="bg-rose-500">Ditolak</Badge>;
      }
    },
    enableHiding: false,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "created_at",
    id: "Created At",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Created At" />;
    },
    cell: ({ row }) => {
      const date = row.getValue("Created At");
      const formatted = dateFormatShort(date);

      return <p>{formatted}</p>;
    },
  },
  {
    accessorKey: "updated_at",
    id: "Updated At",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Updated At" />;
    },
    cell: ({ row }) => {
      const date = row.getValue("Updated At");
      const formatted = dateFormatShort(date);

      return <p>{formatted}</p>;
    },
  },
];
