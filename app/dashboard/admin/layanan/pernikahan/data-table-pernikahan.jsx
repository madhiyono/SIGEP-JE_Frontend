"use client";

import { useState } from "react";

import { Cross2Icon, QuestionMarkCircledIcon } from "@radix-ui/react-icons";

import {
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import DataTable from "@/components/data-table/data-table";
import { Input } from "@/components/ui/input";
import DataTableFacetedFilter from "@/components/data-table/data-table-faceted-filter";
import { Button } from "@/components/ui/button";
import DataTableViewOptions from "@/components/data-table/data-table-view-options";
import PernikahanActions from "./pernikahan-actions";

export default function DataTablePernikahan({ columns, data, user }) {
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnFilters, setColumnFilters] = useState([]);
  const [sorting, setSorting] = useState([]);

  const dataUserFiltered = user;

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
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  const isFiltered = table.getState().columnFilters.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col xl:flex-row items-start xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center xl:space-x-2 flex-wrap xl:flex-nowrap gap-2 xl:gap-0">
          <Input
            placeholder="Filter mempelai pria..."
            value={table.getColumn("Mempelai Pria")?.getFilterValue() ?? ""}
            onChange={(event) =>
              table
                .getColumn("Mempelai Pria")
                ?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
          <Input
            placeholder="Filter mempelai wanita..."
            value={table.getColumn("Mempelai Wanita")?.getFilterValue() ?? ""}
            onChange={(event) =>
              table
                .getColumn("Mempelai Wanita")
                ?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
          {table.getColumn("Status") && (
            <DataTableFacetedFilter
              column={table.getColumn("Status")}
              title="Status"
              options={[
                {
                  value: "BelumProses",
                  label: "BelumProses",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Proses",
                  label: "Proses",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Selesai",
                  label: "Selesai",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Ditolak",
                  label: "Ditolak",
                  icon: QuestionMarkCircledIcon,
                },
              ]}
            />
          )}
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
          <PernikahanActions table={table} user={dataUserFiltered} />
        </div>
      </div>
      <DataTable table={table} columns={columns} />
    </div>
  );
}
