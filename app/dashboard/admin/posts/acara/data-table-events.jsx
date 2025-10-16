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

export default function DataTableEvents({ columns, data }) {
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

  const kategoriColumn = table.getColumn("Kategori");
  const kategoriFacetUniqueValues = kategoriColumn.getFacetedUniqueValues();
  const kategoriOptions = Array.from(kategoriFacetUniqueValues.keys()).map(
    (k) => {
      return {
        value: k,
        label: k,
        icon: QuestionMarkCircledIcon,
      };
    }
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col xl:flex-row items-start xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center xl:space-x-2 flex-wrap xl:flex-nowrap gap-2 xl:gap-0">
          <Input
            placeholder="Filter nama acara..."
            value={table.getColumn("Nama Acara")?.getFilterValue() ?? ""}
            onChange={(event) =>
              table.getColumn("Nama Acara")?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
          {table.getColumn("Jenis") && (
            <DataTableFacetedFilter
              column={table.getColumn("Jenis")}
              title="Jenis Acara"
              options={[
                {
                  value: "Acara",
                  label: "Acara",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Kegiatan",
                  label: "Kegiatan",
                  icon: QuestionMarkCircledIcon,
                },
              ]}
            />
          )}
          {table.getColumn("Kategori") && (
            <DataTableFacetedFilter
              column={table.getColumn("Kategori")}
              title="Kategori Acara"
              options={kategoriOptions}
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
