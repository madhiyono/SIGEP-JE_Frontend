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
import { cn } from "@/lib/utils";

export default function DataTableKeuangan({ columns, data }) {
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
  const nilaiArray = table.getRowModel("Nilai");
  let countKeuangan = 0;
  nilaiArray.rows.map((n) => {
    if (n.original.jenis === "Pemasukkan") {
      countKeuangan += n.original.nilai;
    } else {
      countKeuangan -= n.original.nilai;
    }
  });

  const countKeuanganFormat = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(countKeuangan);

  return (
    <div className="space-y-4">
      <div className="flex flex-col xl:flex-row items-start xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center xl:space-x-2 flex-wrap xl:flex-nowrap gap-2 xl:gap-0">
          <Input
            placeholder="Filter sumber..."
            value={table.getColumn("Sumber")?.getFilterValue() ?? ""}
            onChange={(event) =>
              table.getColumn("Sumber")?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
          {table.getColumn("Jenis Keuangan") && (
            <DataTableFacetedFilter
              column={table.getColumn("Jenis Keuangan")}
              title="Jenis Keuangan"
              options={[
                {
                  value: "Pemasukkan",
                  label: "Pemasukkan",
                  icon: QuestionMarkCircledIcon,
                },
                {
                  value: "Pengeluaran",
                  label: "Pengeluaran",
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
        <div className="flex items-center space-x-2">
          <DataTableViewOptions table={table} />
          <div
            className={cn(
              "text-sm border px-2 mt-4 xl:mt-0 py-1.5 rounded text-white",
              countKeuangan < 0 ? "bg-rose-700" : "bg-emerald-700"
            )}
          >
            Total: {countKeuanganFormat}
          </div>
        </div>
      </div>
      <DataTable table={table} columns={columns} />
    </div>
  );
}
