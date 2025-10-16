"use client";

// Lucide Icons
import { ListCollapse, MoreHorizontal } from "lucide-react";

// Library
import { dateOnlyFormat } from "@/lib/helps";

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
import PenggunaDelete from "./pengguna-delete";
import PenggunaUpdate from "./pengguna-update";

export const ColumnPengguna = [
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
    accessorKey: "nama_lengkap",
    id: "Nama Lengkap",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nama Lengkap" />;
    },
  },
  {
    accessorKey: "email_user",
    id: "Email",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Email" />;
    },
  },
  {
    accessorKey: "jenis_kelamin",
    id: "Jenis Kelamin",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Jenis Kelamin" />;
    },
    enableHiding: false,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "tempat_lahir",
    id: "Tempat Lahir",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Tempat Lahir" />;
    },
    enableHiding: false,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "tanggal_lahir",
    id: "Tanggal Lahir",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Tanggal Lahir" />;
    },
    cell: ({ row }) => {
      const date = row.getValue("Tanggal Lahir");
      const formatted = dateOnlyFormat(date);

      return <p>{formatted}</p>;
    },
  },
  {
    accessorKey: "role",
    id: "Role",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Role" />;
    },
    enableHiding: false,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    id: "Detail",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Detail" />;
    },
    cell: ({ row }) => {
      const data = row.original;

      return (
        <HoverCard>
          <HoverCardTrigger className="hover:text-muted-foreground">
            <ListCollapse className="h-4 w-4" />
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem] space-y-2">
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">No. Telp:</h6>
              <span className="text-sm">{data.no_telp}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Asal:</h6>
              <span className="text-sm">
                {data.detail_user.provinsi}
                {", "}
                {data.detail_user.kota_kabupaten}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Asal Gereja:</h6>
              <span className="text-sm">{data.detail_user.asal_gereja}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Pendidikan:</h6>
              <span className="text-sm">{data.detail_user.pendidikan}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Pekerjaan:</h6>
              <span className="text-sm">
                {data.detail_user.pekerjaan?.nama_pekerjaan}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Status Pernikahan:</h6>
              <span className="text-sm">
                {data.detail_user.status_pernikahan}
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    enableHiding: false,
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
            <PenggunaUpdate data={data} />
            <PenggunaDelete data={data} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
