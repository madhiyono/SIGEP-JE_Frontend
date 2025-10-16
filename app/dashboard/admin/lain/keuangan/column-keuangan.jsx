"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

// Lucide Icons
import { MoreHorizontal } from "lucide-react";

// Library
import { dateFormatShort } from "@/lib/helps";

// Components
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import DataTableColumnHeader from "@/components/data-table/data-table-column-header";
import KeuanganDelete from "./keuangan-delete";
const KeuanganUpdate = dynamic(() => import("./keuangan-update"), {
  ssr: false,
});

export const ColumnKeuangan = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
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
    accessorKey: "jenis",
    id: "Jenis Keuangan",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Jenis Keuangan" />;
    },
    enableHiding: false,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "sumber",
    id: "Sumber",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Sumber" />;
    },
  },
  {
    accessorKey: "keterangan",
    id: "Keterangan",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Keterangan" />;
    },
    cell: ({ row }) => {
      const keterangan = row.getValue("Keterangan");
      return (
        <HoverCard>
          <HoverCardTrigger className="line-clamp-2 hover:underline">
            {keterangan}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem]">
            {keterangan}
          </HoverCardContent>
        </HoverCard>
      );
    },
  },
  {
    accessorKey: "nilai",
    id: "Nilai",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nilai" />;
    },
    cell: ({ row }) => {
      const nilai = row.getValue("Nilai");
      const IDRFormat = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(nilai);
      return <>{IDRFormat}</>;
    },
  },
  {
    accessorKey: "bukti",
    id: "Bukti",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Bukti" />;
    },
    cell: ({ row }) => {
      const bukti = row.getValue("Bukti");
      return <Image src={bukti} alt="Bukti Keuangan" width={96} height={48} />;
    },
    enableSorting: false,
  },
  {
    accessorKey: "user.nama_lengkap",
    id: "Author",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Author" />;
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
    id: "actions",
    cell: ({ row }) => {
      const data = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open Menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <KeuanganUpdate data={data} />
            <KeuanganDelete data={data} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
