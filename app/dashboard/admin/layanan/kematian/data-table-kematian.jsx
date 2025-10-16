"use client";

import { useState } from "react";

import { Cross2Icon } from "@radix-ui/react-icons";

import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import DataTable from "@/components/data-table/data-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DataTableViewOptions from "@/components/data-table/data-table-view-options";
import KematianCreate from "./kematian-create";
import KematianDelete from "./kematian-delete";

export default function DataTableKematian({ columns, data, users, pendeta }) {
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnFilters, setColumnFilters] = useState([]);
  const [sorting, setSorting] = useState([]);

  const dataUser = users;
  const dataUserFiltered = pendeta;

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
    },
    enableRowSelection: true,
    enableMultiRowSelection: false,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const isFiltered = table.getState().columnFilters.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col xl:flex-row items-start xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center xl:space-x-2 flex-wrap xl:flex-nowrap gap-2 xl:gap-0">
          <Input
            placeholder="Filter nama jemaat..."
            value={table.getColumn("Nama Jemaat")?.getFilterValue() ?? ""}
            onChange={(event) =>
              table.getColumn("Nama Jemaat")?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
          {isFiltered && (
            <Button
              variant="ghost"
              onClick={() => table.resetColumnFilters()}
              className="h-8 px-2 lg:px-3"
            >
              Reset
              <Cross2Icon className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
        <div className="flex space-x-2">
          <DataTableViewOptions table={table} />
          <KematianCreate users={dataUser} pendeta={dataUserFiltered} />
          <KematianDelete table={table} />
        </div>
      </div>
      <DataTable table={table} columns={columns} />
    </div>
  );
}
