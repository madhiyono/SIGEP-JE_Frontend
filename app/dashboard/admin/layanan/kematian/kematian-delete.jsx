"use client";

import { useState } from "react";

import { toast } from "sonner";
import { deleteKematian } from "@/lib/mutate-actions";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HashLoader } from "react-spinners";

export default function KematianDelete({ table }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    const selectedRow = table.getSelectedRowModel();
    const data = selectedRow.rows[0].original;
    const responses = await deleteKematian(data.id_kematian);

    if (responses.status) {
      toast.success("Hapus Data Berhasil");
    } else {
      toast.error("Hapus Data Gagal");
    }
    setOpen(false);
    setLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="xl:ml-auto mt-4 xl:mt-0 h-8 flex"
          disabled={
            !(table.getIsAllRowsSelected() || table.getIsSomeRowsSelected())
          }
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Hapus Data
        </Button>
      </DialogTrigger>
      <DialogContent>
        {loading ? (
          <div className="flex justify-center">
            <HashLoader color="#b45309" size={50} />
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Hapus Data</DialogTitle>
              <DialogDescription>
                Apakah Anda Yakin Ingin Menghapus Data Ini?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Batal</Button>
              </DialogClose>
              <Button onClick={onSubmit}>Hapus</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
