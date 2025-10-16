"use client";

// Lucide Icons
import { FileDown, ListCollapse } from "lucide-react";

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

export const ColumnKematian = [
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
    id: "Nama Jemaat",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nama Jemaat" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            {data.user?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">{data.user?.jenis_kelamin}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.user?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.user?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.user.nama_lengkap,
  },
  {
    id: "Pelapor",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Pelapor" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            {data.user_pelapor?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Email:</h6>
              <span className="text-sm">{data.user_pelapor?.email_user}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">
                {data.user_pelapor?.jenis_kelamin}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.user_pelapor?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.user_pelapor?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.user_pelapor.nama_lengkap,
  },
  {
    id: "Detail Kematian",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Detail Kematian" />;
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
                <h6 className="font-semibold text-sm">Waktu Kematian:</h6>
                <span className="text-sm">
                  {dateFormatShort(data.datetime_kematian)}
                </span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Lokasi Ibadah:</h6>
                <span className="text-sm">{data.lokasi_ibadah}</span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">
                  Pendeta yang Melayani:
                </h6>
                <span className="text-sm">
                  {data.user_pendeta?.nama_lengkap}
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Dokumen Pendukung:</h6>
              <h6 className="font-semibold text-sm">
                Surat Pernyataan Meninggal Dunia:
              </h6>
              <a
                target="_blank"
                href={data.surat_kematian}
                rel="noopener noreferrer"
              >
                <FileDown size={36} />
              </a>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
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
];
