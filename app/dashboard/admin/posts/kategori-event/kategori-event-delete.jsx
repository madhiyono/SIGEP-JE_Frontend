"use client";

import { useState } from "react";

import { toast } from "sonner";
import { deleteKategoriEvent } from "@/lib/mutate-actions";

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

export default function KategoriEventDelete({ data }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    const responses = await deleteKategoriEvent(data.id_kategori_event);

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
      <DialogTrigger className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors w-full hover:bg-muted">
        Hapus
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
                Apakah Anda Yakin Ingin Menghapus Kategori Ini?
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
