"use client";

import { Wand } from "lucide-react";

// Components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import PenyerahanAnakUpdate from "./penyerahan-anak-update";
import SertifikatPenyerahanAnak from "./sertifikat-penyerahan-anak";
import AdminSertifikatDownload from "@/components/admin-sertifikat-download";

export default function PenyerahanAnakActions({ table, user }) {
  const dataUserFiltered = user;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="xl:ml-auto mt-4 xl:mt-0 h-8 flex"
          disabled={
            !(table.getIsAllRowsSelected() || table.getIsSomeRowsSelected())
          }
        >
          <Wand className="mr-2 h-4 w-4" />
          Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        <PenyerahanAnakUpdate
          selectedRow={table.getSelectedRowModel()}
          users={dataUserFiltered}
        />
        <SertifikatPenyerahanAnak selectedRow={table.getSelectedRowModel()} />
        <AdminSertifikatDownload
          selectedRow={table.getSelectedRowModel()}
          fileName="Sertifikat Baptis"
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
