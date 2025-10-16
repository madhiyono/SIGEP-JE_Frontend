import { fetchAllPosts } from "@/lib/query-actions";
import { dateFormatAgo } from "@/lib/helps";

// Components
import PostCard from "@/components/post-card";

export default async function RenunganData() {
  const { data } = await fetchAllPosts("Renungan");

  if (data.posts.length === 0) {
    return (
      <div className="text-center mt-12">
        <p className="text-lg font-bold">Belum ada renungan.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-16 mt-12">
      {data.posts.slice(0, 3).map((renungan) => {
        const formatedDate = dateFormatAgo(renungan.updated_at);
        return (
          <PostCard
            key={renungan.id_post}
            href={`/renungan/${renungan.id_post}`}
            image={renungan.gambar_post}
            title={renungan.judul_post}
            update_at={formatedDate}
            author={renungan.author.nama_lengkap}
          >
            {renungan.isi_post}
          </PostCard>
        );
      })}
    </div>
  );
}
