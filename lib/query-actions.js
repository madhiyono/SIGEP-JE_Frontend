"use server";

import { cookies } from "next/headers";
import { gql } from "@apollo/client";
import { query } from "./apollo-client";
import jwt from "jsonwebtoken";

export async function fetchAllPosts(jenisPost) {
  try {
    const responses = await query({
      query: gql`
        query Posts($jenisPost: JenisPost!) {
          posts(jenis_post: $jenisPost) {
            id_post
            judul_post
            isi_post
            gambar_post
            created_at
            updated_at
            author {
              nama_lengkap
            }
          }
        }
      `,
      variables: {
        jenisPost,
      },
      context: {
        fetchOptions: {
          next: { tags: [`Post${jenisPost}`] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllPostsWithoutJenis() {
  try {
    const responses = await query({
      query: gql`
        query AllPosts {
          allPosts {
            id_post
            jenis_post
            judul_post
            gambar_post
            isi_post
            author {
              nama_lengkap
            }
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Posts"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllEvents() {
  try {
    const responses = await query({
      query: gql`
        query Events {
          events {
            id_event
            nama_event
            jenis_event
            datetime_mulai
            datetime_selesai
            lokasi
            keterangan
            created_at
            updated_at
            kategori_event {
              kategori_event
            }
            author {
              nama_lengkap
            }
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Events"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllKategoriEvent() {
  try {
    const responses = await query({
      query: gql`
        query KategoriEvent {
          kategoriEvent {
            id_kategori_event
            kategori_event
            keterangan
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["KategoriEvent"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchDetailPosts(id) {
  try {
    const responses = await query({
      query: gql`
        query Pengumuman($idPost: ID!) {
          post(id_post: $idPost) {
            judul_post
            gambar_post
            isi_post
            created_at
            updated_at
            author {
              nama_lengkap
            }
          }
        }
      `,
      variables: {
        idPost: id,
      },
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchDetailEvents(id) {
  try {
    const responses = await query({
      query: gql`
        query Event($idEvent: ID!) {
          event(id_event: $idEvent) {
            nama_event
            jenis_event
            kategori_event {
              kategori_event
            }
            lokasi
            datetime_mulai
            datetime_selesai
            keterangan
            created_at
            updated_at
            author {
              nama_lengkap
            }
          }
        }
      `,
      variables: {
        idEvent: id,
      },
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllPekerjaan() {
  try {
    const responses = await query({
      query: gql`
        query Pekerjaan {
          pekerjaan {
            id_pekerjaan
            nama_pekerjaan
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Pekerjaan"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllGroupFaq() {
  try {
    const responses = await query({
      query: gql`
        query GroupFaq {
          groupFaq {
            id_group_faq
            nama_group
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["GroupFaq"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllFaq() {
  try {
    const responses = await query({
      query: gql`
        query Faq {
          faq {
            id_faq
            pertanyaan
            Jawaban
            created_at
            updated_at
            id_user
            id_group_faq
            user {
              nama_lengkap
            }
            group_faq {
              nama_group
            }
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Faq"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllInventaris() {
  try {
    const responses = await query({
      query: gql`
        query Inventaris {
          inventaris {
            id_inventaris
            nama_barang
            jumlah
            lokasi
            keterangan
            created_at
            updated_at
            user {
              nama_lengkap
            }
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Inventaris"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllKeuangan() {
  try {
    const responses = await query({
      query: gql`
        query Keuangan {
          keuangan {
            id_keuangan
            jenis
            sumber
            keterangan
            nilai
            bukti
            created_at
            user {
              nama_lengkap
            }
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Keuangan"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllUsers() {
  try {
    const responses = await query({
      query: gql`
        query Users {
          users {
            id_user
            nama_lengkap
            email_user
            no_telp
            tempat_lahir
            tanggal_lahir
            jenis_kelamin
            role
            detail_user {
              id_detail_user
              alamat
              rt_rw
              kelurahan
              kecamatan
              kota_kabupaten
              provinsi
              kode_pos
              status_hidup
              status_pernikahan
              asal_gereja
              pendidikan
              pekerjaan {
                nama_pekerjaan
              }
            }
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Users"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllGroupFaqInclude() {
  try {
    const responses = await query({
      query: gql`
        query GroupFaq {
          groupFaq {
            id_group_faq
            nama_group
            faq {
              id_faq
              pertanyaan
              Jawaban
              user {
                nama_lengkap
              }
            }
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["GroupFaqInclude"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchProfile() {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await query({
      query: gql`
        query User($idUser: ID!) {
          user(id_user: $idUser) {
            id_user
            nama_lengkap
            email_user
            no_telp
            tempat_lahir
            tanggal_lahir
            jenis_kelamin
            detail_user {
              alamat
              rt_rw
              kelurahan
              kecamatan
              kota_kabupaten
              provinsi
              kode_pos
              status_hidup
              status_pernikahan
              asal_gereja
              pendidikan
              id_pekerjaan
            }
          }
        }
      `,
      variables: {
        idUser: id_user,
      },
      context: {
        fetchOptions: {
          next: { tags: ["Profile"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchLogs() {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await query({
      query: gql`
        query Logs($idUser: String!) {
          logs(id_user: $idUser) {
            event
            created_at
          }
        }
      `,
      variables: {
        idUser: id_user,
      },
      context: {
        fetchOptions: {
          next: { tags: ["Logs"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllBaptis() {
  try {
    const responses = await query({
      query: gql`
        query Baptis {
          baptis {
            id_baptis
            pas_foto
            user_baptis {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            ayah {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            ibu {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            baptis_tanggal
            baptis_tempat
            id_user_pendeta
            pendeta {
              nama_lengkap
            }
            sertifikat {
              id_sertifikat
              file
              unique_id
            }
            status
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Baptis"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllPenyerahanAnak() {
  try {
    const responses = await query({
      query: gql`
        query PenyerahanAnak {
          penyerahanAnak {
            id_penyerahan_anak
            nama_lengkap
            jenis_kelamin
            tanggal_lahir
            tempat_lahir
            pas_foto_anak
            akta_kelahiran_anak
            ayah {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            ibu {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            tempat_pemberkatan
            tanggal_pemberkatan
            id_user_pendeta
            pendeta {
              nama_lengkap
            }
            sertifikat {
              id_sertifikat
              file
              unique_id
            }
            status
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["PenyerahanAnak"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllPernikahan() {
  try {
    const responses = await query({
      query: gql`
        query Pernikahan {
          pernikahan {
            id_pernikahan
            pria {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            wanita {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            ayah_pria {
              nama_lengkap
              tempat_lahir
              tanggal_lahir
            }
            ibu_pria {
              nama_lengkap
              tempat_lahir
              tanggal_lahir
            }
            ayah_wanita {
              nama_lengkap
              tempat_lahir
              tanggal_lahir
            }
            ibu_wanita {
              nama_lengkap
              tempat_lahir
              tanggal_lahir
            }
            detail_pernikahan {
              nama_saksi_a
              gereja_saksi_a
              pekerjaan_saksi_a {
                nama_pekerjaan
              }
              tempat_lahir_saksi_a
              tanggal_lahir_saksi_a
              nama_saksi_b
              gereja_saksi_b
              pekerjaan_saksi_b {
                nama_pekerjaan
              }
              tempat_lahir_saksi_b
              tanggal_lahir_saksi_b
              datetime_catatan_sipil
              lokasi_catatan_sipil
              petugas_catatan_sipil
            }
            datetime_nikah
            gereja_nikah
            id_user_pendeta
            pendeta {
              nama_lengkap
            }
            sertifikat {
              id_sertifikat
              file
              unique_id
            }
            status
            created_at
            updated_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Pernikahan"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAllKematian() {
  try {
    const responses = await query({
      query: gql`
        query Kematian {
          kematian {
            id_kematian
            user {
              nama_lengkap
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            user_pelapor {
              nama_lengkap
              email_user
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
            }
            id_user_pendeta
            user_pendeta {
              nama_lengkap
            }
            datetime_kematian
            lokasi_ibadah
            surat_kematian
            created_at
          }
        }
      `,
      context: {
        fetchOptions: {
          next: { tags: ["Kematian"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchAdminDashboardData() {
  try {
    const responses = await query({
      query: gql`
        query AdminDashboardData {
          adminDashboardData {
            totalJemaat
            totalPendeta
            totalKeuangan
            totalInventaris
            totalBaptis
            totalPenyerahanAnak
            totalPernikahan
            totalKematian
          }
        }
      `,
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchSertifikat(id) {
  try {
    const responses = await query({
      query: gql`
        query Sertifikat($uniqueId: String!) {
          sertifikat(unique_id: $uniqueId) {
            id_sertifikat
            file
            unique_id
            created_at
          }
        }
      `,
      variables: {
        uniqueId: id,
      },
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}

export async function fetchLayanan() {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await query({
      query: gql`
        query Layanan($idUser: String!) {
          layanan(id_user: $idUser) {
            baptis {
              id_baptis
              pas_foto
              status
              baptis_tanggal
              baptis_tempat
              created_at
              updated_at
              pendeta {
                nama_lengkap
              }
              ayah {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              ibu {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              user_baptis {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              sertifikat {
                file
              }
            }
            penyerahanAnak {
              id_penyerahan_anak
              nama_lengkap
              jenis_kelamin
              tempat_lahir
              tanggal_lahir
              pas_foto_anak
              akta_kelahiran_anak
              status
              tempat_pemberkatan
              tanggal_pemberkatan
              created_at
              updated_at
              pendeta {
                nama_lengkap
              }
              ayah {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              ibu {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              sertifikat {
                file
              }
            }
            pernikahan {
              status
              gereja_nikah
              datetime_nikah
              created_at
              updated_at
              id_detail_pernikahan
              detail_pernikahan {
                nama_saksi_a
                tempat_lahir_saksi_a
                tanggal_lahir_saksi_a
                gereja_saksi_a
                nama_saksi_b
                tempat_lahir_saksi_b
                tanggal_lahir_saksi_b
                gereja_saksi_b
                petugas_catatan_sipil
                datetime_catatan_sipil
                lokasi_catatan_sipil
                pekerjaan_saksi_a {
                  nama_pekerjaan
                }
                pekerjaan_saksi_b {
                  nama_pekerjaan
                }
              }
              pendeta {
                nama_lengkap
              }
              pria {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              wanita {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              ayah_pria {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              ibu_pria {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              ayah_wanita {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              ibu_wanita {
                nama_lengkap
                email_user
                jenis_kelamin
                tempat_lahir
                tanggal_lahir
              }
              sertifikat {
                file
              }
            }
          }
        }
      `,
      variables: {
        idUser: id_user,
      },
      context: {
        fetchOptions: {
          next: { tags: ["Layanan"] },
          cache: "no-store",
        },
      },
    });

    return responses;
  } catch (e) {
    console.error(e);
  }
}
