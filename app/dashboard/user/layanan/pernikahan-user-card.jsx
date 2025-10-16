"use client";

import { useState } from "react";
import Image from "next/image";

import { dateFormatShort, dateOnlyFormat } from "@/lib/helps";
import { deletePernikahan } from "@/lib/mutate-actions";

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

export default function PernikahanUserCard({ d }) {
  const [loading, setLoading] = useState(false);

  async function deleteHandle() {
    setLoading(true);

    const responses = await deletePernikahan(d.id_detail_pernikahan);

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
              Pernikahan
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
              <b>Lokasi Pemberkatan: </b>
              {d.gereja_nikah ? d.gereja_nikah : "-"}
            </p>
            <p className="font-normal text-gray-700">
              <b>Waktu Pemberkatan: </b>
              {d.datetime_nikah ? dateFormatShort(d.datetime_nikah) : "-"}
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
                    <SheetTitle>Layanan Pernikahan</SheetTitle>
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
                        <h4 className="font-bold">Data Mempelai Pria</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.pria.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.pria.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.pria.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.pria?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.pria?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Mempelai Wanita</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.wanita.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.wanita.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.wanita.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.wanita?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.wanita?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Ayah Mempelai Pria</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.ayah_pria.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.ayah_pria.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.ayah_pria.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.ayah_pria?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.ayah_pria?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Ibu Mempelai Pria</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.ibu_pria.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.ibu_pria.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.ibu_pria.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.ibu_pria?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.ibu_pria?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Ayah Mempelai Wanita</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.ayah_wanita.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.ayah_wanita.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.ayah_wanita.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.ayah_wanita?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.ayah_wanita?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Ibu Mempelai Wanita</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.ibu_wanita.nama_lengkap}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Email:</p>
                          <span>{d.ibu_wanita.email_user}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Jenis Kelamin:</p>
                          <span>{d.ibu_wanita.jenis_kelamin}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.ibu_wanita?.tempat_lahir}
                            {", "}
                            {dateOnlyFormat(d.ibu_wanita?.tanggal_lahir)}
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Saksi Pertama</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.detail_pernikahan.nama_saksi_a}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Asal Gereja:</p>
                          <span>{d.detail_pernikahan.gereja_saksi_a}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.detail_pernikahan.tempat_lahir_saksi_a}
                            {", "}
                            {dateOnlyFormat(
                              d.detail_pernikahan.tanggal_lahir_saksi_a
                            )}
                          </span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Pekerjaan:</p>
                          <span>
                            {
                              d.detail_pernikahan.pekerjaan_saksi_a
                                .nama_pekerjaan
                            }
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Saksi Kedua</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Lengkap:</p>
                          <span>{d.detail_pernikahan.nama_saksi_b}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Asal Gereja:</p>
                          <span>{d.detail_pernikahan.gereja_saksi_b}</span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">
                            Tempat / Tanggal Lahir:
                          </p>
                          <span>
                            {d.detail_pernikahan.tempat_lahir_saksi_b}
                            {", "}
                            {dateOnlyFormat(
                              d.detail_pernikahan.tanggal_lahir_saksi_b
                            )}
                          </span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Pekerjaan:</p>
                          <span>
                            {
                              d.detail_pernikahan.pekerjaan_saksi_b
                                .nama_pekerjaan
                            }
                          </span>
                        </div>
                      </div>
                      <div className="my-6">
                        <h4 className="font-bold">Data Catatan Sipil</h4>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Nama Petugas:</p>
                          <span>
                            {d.detail_pernikahan.petugas_catatan_sipil}
                          </span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Lokasi:</p>
                          <span>
                            {d.detail_pernikahan.lokasi_catatan_sipil}
                          </span>
                        </div>
                        <div className="my-1 text-sm">
                          <p className="font-semibold">Waktu:</p>
                          <span>
                            {dateFormatShort(
                              d.detail_pernikahan.datetime_catatan_sipil
                            )}
                          </span>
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
          <UserSertifikatDownload data={d} fileName="Sertifikat Pernikahan" />
        </div>
      </div>
    </div>
  );
}
