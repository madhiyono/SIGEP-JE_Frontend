"use client";

// Lucide Icons
import { ListCollapse, MoreHorizontal } from "lucide-react";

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
import EventsUpdate from "./events-update";
import EventsDelete from "./events-delete";

export const ColumnEvents = [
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
    accessorKey: "nama_event",
    id: "Nama Acara",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Nama Acara" />;
    },
  },
  {
    accessorKey: "jenis_event",
    id: "Jenis",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Jenis" />;
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "kategori_event.kategori_event",
    id: "Kategori",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Kategori" />;
    },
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
              <h6 className="font-semibold text-sm">Waktu Mulai:</h6>
              <span className="text-sm">
                {dateFormatShort(data.datetime_mulai)}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Waktu Selesai:</h6>
              <span className="text-sm">
                {dateFormatShort(data.datetime_selesai)}
              </span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Lokasi:</h6>
              <span className="text-sm">{data.lokasi}</span>
            </div>
            <div className="flex flex-col">
              <h6 className="font-semibold text-sm">Keterangan:</h6>
              <span className="text-sm">{data.keterangan}</span>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "author.nama_lengkap",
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
            <EventsUpdate data={data} />
            <EventsDelete data={data} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
