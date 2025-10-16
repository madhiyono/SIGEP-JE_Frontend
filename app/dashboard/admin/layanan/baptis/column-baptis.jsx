"use client";

import Image from "next/image";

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import DataTableColumnHeader from "@/components/data-table/data-table-column-header";

export const ColumnBaptis = [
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
            {data.user_baptis?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Email:</h6>
              <span className="text-sm">{data.user_baptis?.email_user}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">{data.user_baptis?.jenis_kelamin}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.user_baptis?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.user_baptis?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.user_baptis.nama_lengkap,
  },
  {
    id: "Nama Ayah Jemaat",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nama Ayah Jemaat" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            {data.ayah?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Email:</h6>
              <span className="text-sm">{data.ayah?.email_user}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">{data.ayah?.jenis_kelamin}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.ayah?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.ayah?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.ayah?.nama_lengkap,
  },
  {
    id: "Nama Ibu Jemaat",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nama Ibu Jemaat" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            {data.ibu?.nama_lengkap}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Email:</h6>
              <span className="text-sm">{data.ibu?.email_user}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Jenis Kelamin:</h6>
              <span className="text-sm">{data.ibu?.jenis_kelamin}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Tempat / Tanggal Lahir:</h6>
              <span className="text-sm">
                {data.ibu?.tempat_lahir}
                {", "}
                {dateOnlyFormat(data.ibu?.tanggal_lahir)}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    accessorFn: (row) => row.ibu?.nama_lengkap,
  },
  {
    id: "Detail Baptis",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Detail Baptis" />;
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
                <h6 className="font-semibold text-sm">Tempat Baptis:</h6>
                <span className="text-sm">{data.baptis_tempat}</span>
              </div>
              <div className="flex flex-col">
                <h6 className="font-semibold text-sm">Tanggal Baptis:</h6>
                <span className="text-sm">
                  {dateOnlyFormat(data.baptis_tanggal)}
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
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Dokumen Pendukung:</h6>
              <h6 className="font-semibold text-sm">Pas Foto:</h6>
              <Dialog>
                <DialogTrigger className="hover:cursor-zoom-in" asChild>
                  <Image
                    src={data.pas_foto}
                    alt="Baptis Image"
                    width={48}
                    height={0}
                  />
                </DialogTrigger>
                <DialogContent className="h-[30rem] w-[30rem] flex justify-center items-center">
                  <DialogTitle></DialogTitle>
                  <DialogDescription></DialogDescription>
                  <Image
                    src={data.pas_foto}
                    alt="Baptis Image"
                    fill
                    sizes="(max-width: 480px) 480px"
                    style={{ objectFit: "contain" }}
                  />
                </DialogContent>
              </Dialog>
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
