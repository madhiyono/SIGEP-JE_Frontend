"use client";

import { useState } from "react";
import Image from "next/image";

import { dateFormatShort, dateOnlyFormat } from "@/lib/helps";
import { deletePenyerahanAnak } from "@/lib/mutate-actions";

// Components
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import UserSertifikatDownload from "@/components/user-sertifikat-download";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { HashLoader } from "react-spinners";
import { FileDown } from "lucide-react";

export default function PenyerahanAnakUserCard({ d }) {
  const [loading, setLoading] = useState(false);

  async function deleteHandle() {
    setLoading(true);

    const responses = await deletePenyerahanAnak(d.id_penyerahan_anak);

    if (responses.status) {
      toast.success("Hapus Permintaan Berhasil");
    } else {
      toast.error("Hapus Permintaan Gagal");
    }

    setLoading(false);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow my-4 p-6">
      <div className="grid grid-cols-1 xl:grid-cols-[80%_20%] items-center">
        <div className="xl:border-r-2">
          <div className="flex flex-col xl:flex-row justify-between items-center mb-2 xl:mr-6">
            <h5 className="text-2xl font-bold tracking-tight text-gray-900">
              Penyerahan Anak
            </h5>
            {d.pendeta ? (
              <span className="font-semibold mt-4 xl:mt-0">
                Pendeta yang Melayani: {d.pendeta.nama_lengkap}
              </span>
            ) : (
              <span className="font-semibold mt-4 xl:mt-0">
                Pendeta yang Melayani: -
              </span>
            )}
          </div>
          <div className="flex justify-between text-sm mb-4 xl:mr-6 gap-2 xl:gap-0">
            <p className="font-normal text-gray-700">
              <b>Tempat Pemberkatan: </b>
              {d.tempat_pemberkatan ? d.tempat_pemberkatan : "-"}
            </p>
            <p className="font-normal text-gray-700">
              <b>Tanggal Pemberkatan: </b>
              {d.tanggal_pemberkatan
                ? dateOnlyFormat(d.tanggal_pemberkatan)
                : "-"}
            </p>
          </div>
          <div className="flex flex-col xl:flex-row justify-between items-center xl:mr-6">
            <div>
              {d.status === "BelumProses" ? (
                <Badge className="bg-gray-500">Belum Proses</Badge>
              ) : d.status === "Proses" ? (
                <Badge className="bg-cyan-500">Proses</Badge>
              ) : d.status === "Selesai" ? (
                <Badge className="bg-emerald-500">Selesai</Badge>
              ) : (
                <Badge className="bg-rose-500">Ditolak</Badge>
              )}
            </div>
            <div className="flex flex-col xl:flex-row space-y-2 xl:space-y-0 xl:space-x-2 mt-4 xl:mt-0">
              {loading ? (
                <div className="mr-8">
                  <HashLoader color="#b45309" size={30} />
                </div>
              ) : (
                <Button
                  onClick={deleteHandle}
                  className="bg-rose-700"
                  disabled={d.status !== "BelumProses"}
                >
                  Batalkan Permintaan
                </Button>
              )}
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Detail Permintaan</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Layanan Penyerahan Anak</SheetTitle>
                    <SheetDescription>
                      <p>
                        <b>Created At:</b> {dateFormatShort(d.created_at)}
                      </p>
                      <p>
                        <b>Updated At:</b> {dateFormatShort(d.updated_at)}
                      </p>
                    </SheetDescription>
                    <ScrollArea className="h-[80vh]">
                      <div className="my-6">
                        <h4 className="font-bold">Data Anak</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Ayah</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.ayah.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.ayah.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.ayah.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.ayah?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.ayah?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Ibu</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.ibu.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.ibu.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.ibu.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.ibu?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.ibu?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Dokumen Pendukung</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Pas Foto Anak:</p>
                          <Dialog>
                            <DialogTrigger
                              className="hover:cursor-zoom-in"
                              asChild
                            >
                              <Image
                                src={d.pas_foto_anak}
                                alt="Anak Image"
                                width={48}
                                height={0}
                              />
                            </DialogTrigger>
                            <DialogContent className="h-[30rem] w-[30rem] flex justify-center items-center">
                              <DialogTitle></DialogTitle>
                              <DialogDescription></DialogDescription>
                              <Image
                                src={d.pas_foto_anak}
                                alt="Anak Image"
                                fill
                                sizes="(max-width: 480px) 480px"
                                style={{ objectFit: "contain" }}
                              />
                            </DialogContent>
                          </Dialog>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Akta Kelahiran Anak:</p>
                          <a
                            target="_blank"
                            href={d.akta_kelahiran_anak}
                            rel="noopener noreferrer"
                          >
                            <FileDown size={36} />
                          </a>
                        </div>
                      </div>
                    </ScrollArea>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center xl:items-end mt-8 xl:mt-0">
          <h5 className="font-bold text-2xl tracking-wide mb-4">Sertifikat</h5>
          <UserSertifikatDownload
            data={d}
            fileName="Sertifikat Penyerahan Anak"
          />
        </div>
      </div>
    </div>
  );
}
