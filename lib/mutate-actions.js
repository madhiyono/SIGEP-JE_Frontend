"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { gql } from "@apollo/client";
import { getClient } from "./apollo-client";
import jwt from "jsonwebtoken";

export async function login(email) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation Login($email: String) {
          login(email: $email)
        }
      `,
      variables: {
        email,
      },
    });

    cookies().set("email", email);

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e.graphQLErrors[0].message);
    return {
      status: false,
      message: "Login Gagal",
    };
  }
}

export async function register(namaLengkap, email, jenisKelamin) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation Register(
          $namaLengkap: String
          $email: String
          $jenisKelamin: JenisKelamin
        ) {
          register(
            nama_lengkap: $namaLengkap
            email: $email
            jenis_kelamin: $jenisKelamin
          )
        }
      `,
      variables: {
        namaLengkap,
        email,
        jenisKelamin,
      },
    });

    cookies().set("email", email);

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e.graphQLErrors[0].message);
    return {
      status: false,
      message: "Registrasi Gagal",
    };
  }
}

export async function resendToken(param) {
  try {
    const cookie = cookies().get("email");
    const email = cookie.value;

    const responses = await getClient().mutate({
      mutation: gql`
        mutation ResendToken($email: String, $param: String) {
          resendToken(email: $email, param: $param)
        }
      `,
      variables: {
        email,
        param,
      },
    });

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e.graphQLErrors[0].message);
    return {
      status: false,
      message: "Gagal Mengirim Ulang Token",
    };
  }
}

export async function verifyToken(token, param) {
  try {
    const cookie = cookies().get("email");
    const email = cookie.value;

    const responses = await getClient().mutate({
      mutation: gql`
        mutation VerifyToken($email: String, $token: String, $param: String) {
          verifyToken(email: $email, token: $token, param: $param) {
            token
          }
        }
      `,
      variables: {
        email,
        token,
        param,
      },
    });

    cookies().delete("email");
    const data = responses.data.verifyToken;
    cookies().set("token", data.token, { secure: true });

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Verifikasi Token Gagal",
    };
  }
}

export async function logout() {
  cookies().delete("token");

  return "Success";
}

export async function deleteFile(jenis_file, nama_file) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteFile($jenisFile: String, $namaFile: String) {
          deleteFile(jenis_file: $jenisFile, nama_file: $namaFile)
        }
      `,
      variables: {
        jenisFile: jenis_file,
        namaFile: nama_file,
      },
    });

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus File Gagal",
    };
  }
}

export async function createPost(
  jenis_post,
  judul_post,
  gambar_post,
  isi_post
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreatePost(
          $judulPost: String
          $jenisPost: String
          $gambarPost: String
          $isiPost: String
          $idUser: String
        ) {
          createPost(
            judul_post: $judulPost
            jenis_post: $jenisPost
            gambar_post: $gambarPost
            isi_post: $isiPost
            id_user: $idUser
          )
        }
      `,
      variables: {
        judulPost: judul_post,
        jenisPost: jenis_post,
        gambarPost: gambar_post,
        isiPost: isi_post,
        idUser: id_user,
      },
    });

    revalidateTag("Posts");
    revalidateTag(`Post${jenis_post}`);

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updatePost(
  id_post,
  jenis_post,
  judul_post,
  gambar_post,
  isi_post
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdatePost(
          $idPost: ID!
          $judulPost: String
          $gambarPost: String
          $isiPost: String
          $idUser: String
        ) {
          updatePost(
            id_post: $idPost
            judul_post: $judulPost
            gambar_post: $gambarPost
            isi_post: $isiPost
            id_user: $idUser
          )
        }
      `,
      variables: {
        idPost: id_post,
        judulPost: judul_post,
        gambarPost: gambar_post,
        isiPost: isi_post,
        idUser: id_user,
      },
    });

    revalidateTag("Posts");
    revalidateTag(`Post${jenis_post}`);

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deletePost(id_post, jenis_post) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeletePost($idPost: ID!) {
          deletePost(id_post: $idPost)
        }
      `,
      variables: {
        idPost: id_post,
      },
    });

    revalidateTag("Posts");
    revalidateTag(`Post${jenis_post}`);

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createKategoriEvent(kategori_event, keterangan) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateKategoriEvent(
          $kategoriEvent: String!
          $keterangan: String!
        ) {
          createKategoriEvent(
            kategori_event: $kategoriEvent
            keterangan: $keterangan
          )
        }
      `,
      variables: {
        kategoriEvent: kategori_event,
        keterangan: keterangan,
      },
    });

    revalidateTag("KategoriEvent");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateKategoriEvent(
  id_kategori_event,
  kategori_event,
  keterangan
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateKategoriEvent(
          $idKategoriEvent: ID!
          $kategoriEvent: String!
          $keterangan: String!
        ) {
          updateKategoriEvent(
            id_kategori_event: $idKategoriEvent
            kategori_event: $kategoriEvent
            keterangan: $keterangan
          )
        }
      `,
      variables: {
        idKategoriEvent: Number(id_kategori_event),
        kategoriEvent: kategori_event,
        keterangan: keterangan,
      },
    });

    revalidateTag("KategoriEvent");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteKategoriEvent(id_kategori_event) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteKategoriEvent($idKategoriEvent: ID!) {
          deleteKategoriEvent(id_kategori_event: $idKategoriEvent)
        }
      `,
      variables: {
        idKategoriEvent: Number(id_kategori_event),
      },
    });

    revalidateTag("KategoriEvent");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createEvent(
  nama_event,
  jenis_event,
  datetime_mulai,
  datetime_selesai,
  lokasi,
  keterangan,
  id_kategori_event
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateEvent(
          $namaEvent: String!
          $jenisEvent: JenisEvent!
          $datetimeMulai: DateTime!
          $datetimeSelesai: DateTime!
          $lokasi: String!
          $keterangan: String!
          $idKategoriEvent: Int!
          $idUser: String!
        ) {
          createEvent(
            nama_event: $namaEvent
            jenis_event: $jenisEvent
            datetime_mulai: $datetimeMulai
            datetime_selesai: $datetimeSelesai
            lokasi: $lokasi
            keterangan: $keterangan
            id_kategori_event: $idKategoriEvent
            id_user: $idUser
          )
        }
      `,
      variables: {
        namaEvent: nama_event,
        jenisEvent: jenis_event,
        datetimeMulai: datetime_mulai,
        datetimeSelesai: datetime_selesai,
        lokasi: lokasi,
        keterangan: keterangan,
        idKategoriEvent: Number(id_kategori_event),
        idUser: id_user,
      },
    });

    revalidateTag("Events");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateEvent(
  id_event,
  nama_event,
  jenis_event,
  datetime_mulai,
  datetime_selesai,
  lokasi,
  keterangan
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateEvent(
          $idEvent: ID!
          $namaEvent: String!
          $jenisEvent: JenisEvent!
          $datetimeMulai: DateTime!
          $datetimeSelesai: DateTime!
          $lokasi: String!
          $keterangan: String!
          $idUser: String!
        ) {
          updateEvent(
            id_event: $idEvent
            nama_event: $namaEvent
            jenis_event: $jenisEvent
            datetime_mulai: $datetimeMulai
            datetime_selesai: $datetimeSelesai
            lokasi: $lokasi
            keterangan: $keterangan
            id_user: $idUser
          )
        }
      `,
      variables: {
        idEvent: id_event,
        namaEvent: nama_event,
        jenisEvent: jenis_event,
        datetimeMulai: datetime_mulai,
        datetimeSelesai: datetime_selesai,
        lokasi: lokasi,
        keterangan: keterangan,
        idUser: id_user,
      },
    });

    revalidateTag("Events");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteEvent(id_event) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteEvent($idEvent: ID!) {
          deleteEvent(id_event: $idEvent)
        }
      `,
      variables: {
        idEvent: id_event,
      },
    });

    revalidateTag("Events");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createPekerjaan(nama_pekerjaan) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreatePekerjaan($namaPekerjaan: String!) {
          createPekerjaan(nama_pekerjaan: $namaPekerjaan)
        }
      `,
      variables: {
        namaPekerjaan: nama_pekerjaan,
      },
    });

    revalidateTag("Pekerjaan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updatePekerjaan(id_pekerjaan, nama_pekerjaan) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdatePekerjaan($idPekerjaan: ID!, $namaPekerjaan: String!) {
          updatePekerjaan(
            id_pekerjaan: $idPekerjaan
            nama_pekerjaan: $namaPekerjaan
          )
        }
      `,
      variables: {
        idPekerjaan: Number(id_pekerjaan),
        namaPekerjaan: nama_pekerjaan,
      },
    });

    revalidateTag("Pekerjaan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deletePekerjaan(id_pekerjaan) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeletePekerjaan($idPekerjaan: ID!) {
          deletePekerjaan(id_pekerjaan: $idPekerjaan)
        }
      `,
      variables: {
        idPekerjaan: Number(id_pekerjaan),
      },
    });

    revalidateTag("Pekerjaan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createGroupFaq(nama_group) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateGroupFaq($namaGroup: String) {
          createGroupFaq(nama_group: $namaGroup)
        }
      `,
      variables: {
        namaGroup: nama_group,
      },
    });

    revalidateTag("GroupFaq");
    revalidateTag("GroupFaqInclude");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateGroupFaq(id_group_faq, nama_group) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateGroupFaq($idGroupFaq: ID!, $namaGroup: String) {
          updateGroupFaq(id_group_faq: $idGroupFaq, nama_group: $namaGroup)
        }
      `,
      variables: {
        idGroupFaq: Number(id_group_faq),
        namaGroup: nama_group,
      },
    });

    revalidateTag("GroupFaq");
    revalidateTag("GroupFaqInclude");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteGroupFaq(id_group_faq) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteGroupFaq($idGroupFaq: ID!) {
          deleteGroupFaq(id_group_faq: $idGroupFaq)
        }
      `,
      variables: {
        idGroupFaq: Number(id_group_faq),
      },
    });

    revalidateTag("GroupFaq");
    revalidateTag("GroupFaqInclude");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createFaq(pertanyaan, Jawaban, id_group_faq) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateFaq(
          $pertanyaan: String!
          $jawaban: String!
          $idUser: String!
          $idGroupFaq: Int!
        ) {
          createFaq(
            pertanyaan: $pertanyaan
            Jawaban: $jawaban
            id_user: $idUser
            id_group_faq: $idGroupFaq
          )
        }
      `,
      variables: {
        pertanyaan,
        jawaban: Jawaban,
        idUser: id_user,
        idGroupFaq: Number(id_group_faq),
      },
    });

    revalidateTag("Faq");
    revalidateTag("GroupFaqInclude");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e.networkError.result);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateFaq(id_faq, pertanyaan, Jawaban) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateFaq(
          $idFaq: ID!
          $pertanyaan: String!
          $jawaban: String!
          $idUser: String!
        ) {
          updateFaq(
            id_faq: $idFaq
            pertanyaan: $pertanyaan
            Jawaban: $jawaban
            id_user: $idUser
          )
        }
      `,
      variables: {
        idFaq: Number(id_faq),
        pertanyaan,
        jawaban: Jawaban,
        idUser: id_user,
      },
    });

    revalidateTag("Faq");
    revalidateTag("GroupFaqInclude");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteFaq(id_faq) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteFaq($idFaq: ID!) {
          deleteFaq(id_faq: $idFaq)
        }
      `,
      variables: {
        idFaq: Number(id_faq),
      },
    });

    revalidateTag("Faq");
    revalidateTag("GroupFaqInclude");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createInventaris(
  nama_barang,
  jumlah,
  lokasi,
  keterangan
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateInventaris(
          $namaBarang: String
          $jumlah: Int
          $lokasi: String
          $keterangan: String
          $idUser: String
        ) {
          createInventaris(
            nama_barang: $namaBarang
            jumlah: $jumlah
            lokasi: $lokasi
            keterangan: $keterangan
            id_user: $idUser
          )
        }
      `,
      variables: {
        namaBarang: nama_barang,
        jumlah: Number(jumlah),
        lokasi: lokasi,
        keterangan: keterangan,
        idUser: id_user,
      },
    });

    revalidateTag("Inventaris");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateInventaris(
  id_inventaris,
  nama_barang,
  jumlah,
  lokasi,
  keterangan
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateInventaris(
          $idInventaris: Int!
          $namaBarang: String
          $jumlah: Int
          $lokasi: String
          $keterangan: String
          $idUser: String
        ) {
          updateInventaris(
            id_inventaris: $idInventaris
            nama_barang: $namaBarang
            jumlah: $jumlah
            lokasi: $lokasi
            keterangan: $keterangan
            id_user: $idUser
          )
        }
      `,
      variables: {
        idInventaris: Number(id_inventaris),
        namaBarang: nama_barang,
        jumlah: Number(jumlah),
        lokasi: lokasi,
        keterangan: keterangan,
        idUser: id_user,
      },
    });

    revalidateTag("Inventaris");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteInventaris(id_inventaris) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteInventaris($idInventaris: Int!) {
          deleteInventaris(id_inventaris: $idInventaris)
        }
      `,
      variables: {
        idInventaris: Number(id_inventaris),
      },
    });

    revalidateTag("Inventaris");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createKeuangan(jenis, sumber, keterangan, nilai, bukti) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateKeuangan(
          $jenis: JenisKeuangan
          $sumber: String
          $keterangan: String
          $nilai: Int
          $bukti: String
          $idUser: String
        ) {
          createKeuangan(
            jenis: $jenis
            sumber: $sumber
            keterangan: $keterangan
            nilai: $nilai
            bukti: $bukti
            id_user: $idUser
          )
        }
      `,
      variables: {
        jenis: jenis,
        sumber: sumber,
        keterangan: keterangan,
        nilai: Number(nilai),
        bukti: bukti,
        idUser: id_user,
      },
    });

    revalidateTag("Keuangan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateKeuangan(
  id_keuangan,
  jenis,
  sumber,
  keterangan,
  nilai,
  bukti
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateKeuangan(
          $idKeuangan: Int!
          $jenis: JenisKeuangan
          $sumber: String
          $keterangan: String
          $nilai: Int
          $bukti: String
          $idUser: String
        ) {
          updateKeuangan(
            id_keuangan: $idKeuangan
            jenis: $jenis
            sumber: $sumber
            keterangan: $keterangan
            nilai: $nilai
            bukti: $bukti
            id_user: $idUser
          )
        }
      `,
      variables: {
        idKeuangan: Number(id_keuangan),
        jenis: jenis,
        sumber: sumber,
        keterangan: keterangan,
        nilai: Number(nilai),
        bukti: bukti,
        idUser: id_user,
      },
    });

    revalidateTag("Keuangan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteKeuangan(id_keuangan) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteKeuangan($idKeuangan: Int!) {
          deleteKeuangan(id_keuangan: $idKeuangan)
        }
      `,
      variables: {
        idKeuangan: Number(id_keuangan),
      },
    });

    revalidateTag("Keuangan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createBaptis(id_user_ayah, id_user_ibu, pas_foto) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateBaptis(
          $idUser: String!
          $idUserAyah: String!
          $idUserIbu: String!
          $pasFoto: String!
        ) {
          createBaptis(
            id_user: $idUser
            id_user_ayah: $idUserAyah
            id_user_ibu: $idUserIbu
            pas_foto: $pasFoto
          ) {
            token
          }
        }
      `,
      variables: {
        idUser: id_user,
        idUserAyah: id_user_ayah,
        idUserIbu: id_user_ibu,
        pasFoto: pas_foto,
      },
    });

    revalidateTag("Baptis");
    revalidateTag("Layanan");

    const data = responses.data.createBaptis;
    cookies().set("token", data.token, { secure: true });

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updateBaptis(
  id_baptis,
  baptis_tanggal,
  baptis_tempat,
  id_user_pendeta,
  status
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateBaptis(
          $idBaptis: String!
          $baptisTanggal: Date
          $baptisTempat: String
          $idUserPendeta: String
          $status: StatusLayanan!
        ) {
          updateBaptis(
            id_baptis: $idBaptis
            baptis_tanggal: $baptisTanggal
            baptis_tempat: $baptisTempat
            id_user_pendeta: $idUserPendeta
            status: $status
          )
        }
      `,
      variables: {
        idBaptis: id_baptis,
        baptisTanggal: baptis_tanggal,
        baptisTempat: baptis_tempat,
        idUserPendeta: id_user_pendeta,
        status: status,
      },
    });

    revalidateTag("Baptis");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function sertifikatBaptis(
  idSertifikat,
  id_baptis,
  file,
  unique_id
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation SertifikatBaptis(
          $idSertifikat: String
          $idBaptis: String!
          $file: String!
          $uniqueId: String!
        ) {
          sertifikatBaptis(
            idSertifikat: $idSertifikat
            id_baptis: $idBaptis
            file: $file
            unique_id: $uniqueId
          )
        }
      `,
      variables: {
        idSertifikat: idSertifikat,
        idBaptis: id_baptis,
        file: file,
        uniqueId: unique_id,
      },
    });

    revalidateTag("Baptis");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteBaptis(id_baptis) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteBaptis($idBaptis: ID!) {
          deleteBaptis(id_baptis: $idBaptis)
        }
      `,
      variables: {
        idBaptis: id_baptis,
      },
    });

    revalidateTag("Baptis");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createPenyerahanAnak(
  nama_lengkap,
  jenis_kelamin,
  tempat_lahir,
  tanggal_lahir,
  pas_foto_anak,
  akta_kelahiran_anak,
  id_user_ayah,
  id_user_ibu
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreatePenyerahanAnak(
          $namaLengkap: String!
          $jenisKelamin: JenisKelamin!
          $tempatLahir: String!
          $tanggalLahir: Date!
          $pasFotoAnak: String!
          $aktaKelahiranAnak: String!
          $idUserAyah: String!
          $idUserIbu: String!
        ) {
          createPenyerahanAnak(
            nama_lengkap: $namaLengkap
            jenis_kelamin: $jenisKelamin
            tempat_lahir: $tempatLahir
            tanggal_lahir: $tanggalLahir
            pas_foto_anak: $pasFotoAnak
            akta_kelahiran_anak: $aktaKelahiranAnak
            id_user_ayah: $idUserAyah
            id_user_ibu: $idUserIbu
          )
        }
      `,
      variables: {
        namaLengkap: nama_lengkap,
        jenisKelamin: jenis_kelamin,
        tempatLahir: tempat_lahir,
        tanggalLahir: tanggal_lahir,
        pasFotoAnak: pas_foto_anak,
        aktaKelahiranAnak: akta_kelahiran_anak,
        idUserAyah: id_user_ayah,
        idUserIbu: id_user_ibu,
      },
    });

    revalidateTag("PenyerahanAnak");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updatePenyerahanAnak(
  id_penyerahan_anak,
  tanggal_pemberkatan,
  tempat_pemberkatan,
  id_user_pendeta,
  status
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdatePenyerahanAnak(
          $idPenyerahanAnak: String!
          $tanggalPemberkatan: Date
          $tempatPemberkatan: String
          $idUserPendeta: String
          $status: StatusLayanan!
        ) {
          updatePenyerahanAnak(
            id_penyerahan_anak: $idPenyerahanAnak
            tanggal_pemberkatan: $tanggalPemberkatan
            tempat_pemberkatan: $tempatPemberkatan
            id_user_pendeta: $idUserPendeta
            status: $status
          )
        }
      `,
      variables: {
        idPenyerahanAnak: id_penyerahan_anak,
        tanggalPemberkatan: tanggal_pemberkatan,
        tempatPemberkatan: tempat_pemberkatan,
        idUserPendeta: id_user_pendeta,
        status: status,
      },
    });

    revalidateTag("PenyerahanAnak");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function sertifikatPenyerahanAnak(
  idSertifikat,
  id_penyerahan_anak,
  file,
  unique_id
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation SertifikatPenyerahanAnak(
          $idSertifikat: String
          $idPenyerahanAnak: String!
          $file: String!
          $uniqueId: String!
        ) {
          sertifikatPenyerahanAnak(
            idSertifikat: $idSertifikat
            id_penyerahan_anak: $idPenyerahanAnak
            file: $file
            unique_id: $uniqueId
          )
        }
      `,
      variables: {
        idSertifikat: idSertifikat,
        idPenyerahanAnak: id_penyerahan_anak,
        file: file,
        uniqueId: unique_id,
      },
    });

    revalidateTag("PenyerahanAnak");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deletePenyerahanAnak(id_penyerahan_anak) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeletePenyerahanAnak($idPenyerahanAnak: ID!) {
          deletePenyerahanAnak(id_penyerahan_anak: $idPenyerahanAnak)
        }
      `,
      variables: {
        idPenyerahanAnak: id_penyerahan_anak,
      },
    });

    revalidateTag("PenyerahanAnak");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createPernikahan(
  id_user_pria,
  id_user_wanita,
  id_user_ayah_pria,
  id_user_ibu_pria,
  id_user_ayah_wanita,
  id_user_ibu_wanita,
  nama_saksi_a,
  tempat_lahir_saksi_a,
  tanggal_lahir_saksi_a,
  gereja_saksi_a,
  nama_saksi_b,
  tempat_lahir_saksi_b,
  tanggal_lahir_saksi_b,
  gereja_saksi_b,
  id_pekerjaan_saksi_a,
  id_pekerjaan_saksi_b
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_self = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreatePernikahan(
          $idSelf: String!
          $idUserPria: String!
          $idUserWanita: String!
          $idUserAyahPria: String!
          $idUserIbuPria: String!
          $idUserAyahWanita: String!
          $idUserIbuWanita: String!
          $namaSaksiA: String!
          $tempatLahirSaksiA: String!
          $tanggalLahirSaksiA: Date!
          $gerejaSaksiA: String!
          $namaSaksiB: String!
          $tempatLahirSaksiB: String!
          $tanggalLahirSaksiB: Date!
          $gerejaSaksiB: String!
          $idPekerjaanSaksiA: Int!
          $idPekerjaanSaksiB: Int!
        ) {
          createPernikahan(
            id_self: $idSelf
            id_user_pria: $idUserPria
            id_user_wanita: $idUserWanita
            id_user_ayah_pria: $idUserAyahPria
            id_user_ibu_pria: $idUserIbuPria
            id_user_ayah_wanita: $idUserAyahWanita
            id_user_ibu_wanita: $idUserIbuWanita
            nama_saksi_a: $namaSaksiA
            tempat_lahir_saksi_a: $tempatLahirSaksiA
            tanggal_lahir_saksi_a: $tanggalLahirSaksiA
            gereja_saksi_a: $gerejaSaksiA
            nama_saksi_b: $namaSaksiB
            tempat_lahir_saksi_b: $tempatLahirSaksiB
            tanggal_lahir_saksi_b: $tanggalLahirSaksiB
            gereja_saksi_b: $gerejaSaksiB
            id_pekerjaan_saksi_a: $idPekerjaanSaksiA
            id_pekerjaan_saksi_b: $idPekerjaanSaksiB
          ) {
            token
          }
        }
      `,
      variables: {
        idSelf: id_self,
        idUserPria: id_user_pria,
        idUserWanita: id_user_wanita,
        idUserAyahPria: id_user_ayah_pria,
        idUserIbuPria: id_user_ibu_pria,
        idUserAyahWanita: id_user_ayah_wanita,
        idUserIbuWanita: id_user_ibu_wanita,
        namaSaksiA: nama_saksi_a,
        tempatLahirSaksiA: tempat_lahir_saksi_a,
        tanggalLahirSaksiA: tanggal_lahir_saksi_a,
        gerejaSaksiA: gereja_saksi_a,
        namaSaksiB: nama_saksi_b,
        tempatLahirSaksiB: tempat_lahir_saksi_b,
        tanggalLahirSaksiB: tanggal_lahir_saksi_b,
        gerejaSaksiB: gereja_saksi_b,
        idPekerjaanSaksiA: Number(id_pekerjaan_saksi_a),
        idPekerjaanSaksiB: Number(id_pekerjaan_saksi_b),
      },
    });

    revalidateTag("Pernikahan");
    revalidateTag("Layanan");

    const data = responses.data.createPernikahan;
    cookies().set("token", data.token, { secure: true });

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function updatePernikahan(
  id_pernikahan,
  datetime_nikah,
  gereja_nikah,
  petugas_catatan_sipil,
  datetime_catatan_sipil,
  lokasi_catatan_sipil,
  id_user_pendeta,
  status
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdatePernikahan(
          $idPernikahan: String!
          $datetimeNikah: DateTime
          $gerejaNikah: String
          $petugasCatatanSipil: String
          $datetimeCatatanSipil: DateTime
          $lokasiCatatanSipil: String
          $idUserPendeta: String
          $status: StatusLayanan!
        ) {
          updatePernikahan(
            id_pernikahan: $idPernikahan
            datetime_nikah: $datetimeNikah
            gereja_nikah: $gerejaNikah
            petugas_catatan_sipil: $petugasCatatanSipil
            datetime_catatan_sipil: $datetimeCatatanSipil
            lokasi_catatan_sipil: $lokasiCatatanSipil
            id_user_pendeta: $idUserPendeta
            status: $status
          )
        }
      `,
      variables: {
        idPernikahan: id_pernikahan,
        datetimeNikah: datetime_nikah,
        gerejaNikah: gereja_nikah,
        petugasCatatanSipil: petugas_catatan_sipil,
        datetimeCatatanSipil: datetime_catatan_sipil,
        lokasiCatatanSipil: lokasi_catatan_sipil,
        idUserPendeta: id_user_pendeta,
        status: status,
      },
    });

    revalidateTag("Pernikahan");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function sertifikatPernikahan(
  idSertifikat,
  id_pernikahan,
  file,
  unique_id
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation SertifikatPernikahan(
          $idPernikahan: String!
          $file: String!
          $uniqueId: String!
          $idSertifikat: String
        ) {
          sertifikatPernikahan(
            id_pernikahan: $idPernikahan
            file: $file
            unique_id: $uniqueId
            idSertifikat: $idSertifikat
          )
        }
      `,
      variables: {
        idSertifikat: idSertifikat,
        idPernikahan: id_pernikahan,
        file: file,
        uniqueId: unique_id,
      },
    });

    revalidateTag("Pernikahan");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deletePernikahan(id_detail_pernikahan) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeletePernikahan($idDetailPernikahan: ID!) {
          deletePernikahan(id_detail_pernikahan: $idDetailPernikahan)
        }
      `,
      variables: {
        idDetailPernikahan: id_detail_pernikahan,
      },
    });

    revalidateTag("Pernikahan");
    revalidateTag("Layanan");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function createKematian(
  datetime_kematian,
  surat_kematian,
  lokasi_ibadah,
  id_user,
  id_user_pelapor,
  id_user_pendeta
) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation CreateKematian(
          $idUser: String!
          $idUserPelapor: String!
          $datetimeKematian: DateTime
          $suratKematian: String
          $lokasiIbadah: String
          $idUserPendeta: String
        ) {
          createKematian(
            id_user: $idUser
            id_user_pelapor: $idUserPelapor
            datetime_kematian: $datetimeKematian
            surat_kematian: $suratKematian
            lokasi_ibadah: $lokasiIbadah
            id_user_pendeta: $idUserPendeta
          )
        }
      `,
      variables: {
        idUser: id_user,
        idUserPelapor: id_user_pelapor,
        datetimeKematian: datetime_kematian,
        suratKematian: surat_kematian,
        lokasiIbadah: lokasi_ibadah,
        idUserPendeta: id_user_pendeta,
      },
    });

    revalidateTag("Kematian");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Tambah Data Gagal",
    };
  }
}

export async function deleteKematian(id_kematian) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteKematian($idKematian: ID!) {
          deleteKematian(id_kematian: $idKematian)
        }
      `,
      variables: {
        idKematian: id_kematian,
      },
    });

    revalidateTag("Kematian");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}

export async function updateKredensialProfile(
  nama_lengkap,
  no_telp,
  tempat_lahir,
  tanggal_lahir,
  jenis_kelamin
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateKredensialProfile(
          $idUser: ID!
          $namaLengkap: String!
          $noTelp: String
          $tempatLahir: String
          $tanggalLahir: DateTime
          $jenisKelamin: JenisKelamin!
        ) {
          updateKredensialProfile(
            id_user: $idUser
            nama_lengkap: $namaLengkap
            no_telp: $noTelp
            tempat_lahir: $tempatLahir
            tanggal_lahir: $tanggalLahir
            jenis_kelamin: $jenisKelamin
          ) {
            token
          }
        }
      `,
      variables: {
        idUser: id_user,
        namaLengkap: nama_lengkap,
        noTelp: no_telp,
        tempatLahir: tempat_lahir,
        tanggalLahir: tanggal_lahir,
        jenisKelamin: jenis_kelamin,
      },
    });

    revalidateTag("Profile");

    const data = responses.data.updateKredensialProfile;
    cookies().set("token", data.token, { secure: true });

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function updateDetailProfile(
  alamat,
  rt_rw,
  kelurahan,
  kecamatan,
  kota_kabupaten,
  provinsi,
  kode_pos,
  status_pernikahan,
  asal_gereja,
  pendidikan,
  id_pekerjaan
) {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  const id_user = tokenData?.id;

  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateDetailProfile(
          $idUser: ID!
          $alamat: String
          $rtRw: String
          $kelurahan: String
          $kecamatan: String
          $kotaKabupaten: String
          $provinsi: String
          $kodePos: String
          $statusPernikahan: StatusPernikahan!
          $asalGereja: String
          $pendidikan: Pendidikan
          $idPekerjaan: Int
        ) {
          updateDetailProfile(
            id_user: $idUser
            alamat: $alamat
            rt_rw: $rtRw
            kelurahan: $kelurahan
            kecamatan: $kecamatan
            kota_kabupaten: $kotaKabupaten
            provinsi: $provinsi
            kode_pos: $kodePos
            status_pernikahan: $statusPernikahan
            asal_gereja: $asalGereja
            pendidikan: $pendidikan
            id_pekerjaan: $idPekerjaan
          )
        }
      `,
      variables: {
        idUser: id_user,
        alamat: alamat,
        rtRw: rt_rw,
        kelurahan: kelurahan,
        kecamatan: kecamatan,
        kotaKabupaten: kota_kabupaten,
        provinsi: provinsi,
        kodePos: kode_pos,
        statusPernikahan: status_pernikahan,
        asalGereja: asal_gereja,
        pendidikan: pendidikan,
        idPekerjaan: Number(id_pekerjaan),
      },
    });

    revalidateTag("Profile");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function updateUserRole(id_user, role) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation UpdateUserRole($idUser: ID!, $role: Role!) {
          updateUserRole(id_user: $idUser, role: $role)
        }
      `,
      variables: {
        idUser: id_user,
        role: role,
      },
    });

    revalidateTag("Users");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Ubah Data Gagal",
    };
  }
}

export async function deleteUser(id_detail_user) {
  try {
    const responses = await getClient().mutate({
      mutation: gql`
        mutation DeleteUser($idDetailUser: ID!) {
          deleteUser(id_detail_user: $idDetailUser)
        }
      `,
      variables: {
        idDetailUser: id_detail_user,
      },
    });

    revalidateTag("Users");

    return {
      status: true,
      responses,
    };
  } catch (e) {
    console.error(e);
    return {
      status: false,
      message: "Hapus Data Gagal",
    };
  }
}
