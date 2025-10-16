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
import FAQUpdate from "./faq-update";
import FAQDelete from "./faq-delete";

export const ColumnFAQ = [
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
    accessorKey: "pertanyaan",
    id: "Pertanyaan",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Pertanyaan" />;
    },
    cell: ({ row }) => {
      const pertanyaan = row.getValue("Pertanyaan");
      return (
        <HoverCard>
          <HoverCardTrigger className="line-clamp-2 hover:underline">
            {pertanyaan}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem]">
            {pertanyaan}
          </HoverCardContent>
        </HoverCard>
      );
    },
  },
  {
    accessorKey: "Jawaban",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Jawaban" />;
    },
    cell: ({ row }) => {
      const jawaban = row.getValue("Jawaban");
      return (
        <HoverCard>
          <HoverCardTrigger className="line-clamp-3 hover:underline">
            {jawaban}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem]">{jawaban}</HoverCardContent>
        </HoverCard>
      );
    },
  },
  {
    accessorKey: "group_faq.nama_group",
    id: "Kategori FAQ",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Kategori FAQ" />;
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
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
            <FAQUpdate data={data} />
            <FAQDelete data={data} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
