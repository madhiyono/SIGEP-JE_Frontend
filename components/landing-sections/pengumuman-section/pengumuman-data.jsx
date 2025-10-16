import { fetchAllPosts } from "@/lib/query-actions";
import { dateFormatAgo } from "@/lib/helps";
import PostCard from "@/components/post-card";

export default async function PengumumanData() {
  const { data } = await fetchAllPosts("Pengumuman");

  if (data.posts.length === 0) {
    return (
      <div className="text-center mt-12">
        <p className="text-lg font-bold">Belum ada pengumuman.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-16 mt-12">
      {data.posts.slice(0, 3).map((pengumuman) => {
        const formatedDate = dateFormatAgo(pengumuman.updated_at);
        return (
          <PostCard
            key={pengumuman.id_post}
            href={`/pengumuman/${pengumuman.id_post}`}
            image={pengumuman.gambar_post}
            title={pengumuman.judul_post}
            update_at={formatedDate}
            author={pengumuman.author.nama_lengkap}
          >
            {pengumuman.isi_post}
          </PostCard>
        );
      })}
    </div>
  );
}
