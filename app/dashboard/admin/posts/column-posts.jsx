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
import PostsDelete from "./posts-delete";
const PostsUpdate = dynamic(() => import("./posts-update"), {
  ssr: false,
});

export const ColumnPosts = [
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
    accessorKey: "judul_post",
    id: "Judul",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Judul" />;
    },
  },
  {
    accessorKey: "gambar_post",
    id: "Gambar",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Gambar" />;
    },
    cell: ({ row }) => {
      const gambar = row.getValue("Gambar");
      return <Image src={gambar} alt="Post Image" width={96} height={48} />;
    },
    enableSorting: false,
  },
  {
    accessorKey: "isi_post",
    id: "Isi",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Isi" />;
    },
    cell: ({ row }) => {
      const isi = row.getValue("Isi");
      return (
        <HoverCard>
          <HoverCardTrigger className="line-clamp-3 hover:underline w-96">
            {isi}
          </HoverCardTrigger>
          <HoverCardContent className="w-[35rem]">{isi}</HoverCardContent>
        </HoverCard>
      );
    },
  },
  {
    accessorKey: "author.nama_lengkap",
    id: "Author",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Author" />;
    },
  },
  {
    accessorKey: "jenis_post",
    id: "Jenis Post",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Jenis Post" />;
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
            <PostsUpdate data={data} />
            <PostsDelete data={data} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
