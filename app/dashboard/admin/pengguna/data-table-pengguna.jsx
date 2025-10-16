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

export default function DataTablePengguna({ columns, data }) {
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnFilters, setColumnFilters] = useState([]);
  const [sorting, setSorting] = useState([]);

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

  const tempatLahirColumn = table.getColumn("Tempat Lahir");
  const tempatLahirFacetUniqueValues =
    tempatLahirColumn.getFacetedUniqueValues();
  const tempatLahirOptions = Array.from(
    tempatLahirFacetUniqueValues.keys()
  ).map((k) => {
    return {
      value: k,
      label: k,
      icon: QuestionMarkCircledIcon,
    };
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col xl:flex-row items-start xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center xl:space-x-2 flex-wrap xl:flex-nowrap gap-2 xl:gap-0">
          <Input
            placeholder="Filter nama pengguna..."
            value={table.getColumn("Nama Lengkap")?.getFilterValue() ?? ""}
            onChange={(event) =>
              table
                .getColumn("Nama Lengkap")
                ?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
          {table.getColumn("Jenis Kelamin") && (
            <DataTableFacetedFilter
              column={table.getColumn("Jenis Kelamin")}
              title="Jenis Kelamin"
              options={[
                {
                  value: "Pria",
                  label: "Pria",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Wanita",
                  label: "Wanita",
                  icon: QuestionMarkCircledIcon,
                },
              ]}
            />
          )}
          {table.getColumn("Tempat Lahir") && (
            <DataTableFacetedFilter
              column={table.getColumn("Tempat Lahir")}
              title="Tempat Lahir"
              options={tempatLahirOptions}
            />
          )}
          {table.getColumn("Role") && (
            <DataTableFacetedFilter
              column={table.getColumn("Role")}
              title="Role"
              options={[
                {
                  value: "User",
                  label: "User",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Pendeta",
                  label: "Pendeta",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Admin",
                  label: "Admin",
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
        <DataTableViewOptions table={table} />
      </div>
      <DataTable table={table} columns={columns} />
    </div>
  );
}
