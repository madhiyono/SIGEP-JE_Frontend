"use client";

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
import InventarisDelete from "./inventaris-delete";
import InventarisUpdate from "./inventaris-update";

export const ColumnInventaris = [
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
    accessorKey: "nama_barang",
    id: "Nama Barang",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nama Barang" />;
    },
  },
  {
    accessorKey: "jumlah",
    id: "Jumlah",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Jumlah" />;
    },
  },
  {
    accessorKey: "lokasi",
    id: "Lokasi",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Lokasi" />;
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
            <InventarisUpdate data={data} />
            <InventarisDelete data={data} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
