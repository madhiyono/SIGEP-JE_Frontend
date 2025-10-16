import { fetchAllPosts } from "@/lib/query-actions";

// Components
import PostList from "@/components/post-list";
import PostPagination from "@/components/post-pagination";

export default async function PageRenunganData() {
  const { data } = await fetchAllPosts("Renungan");

  if (data.posts.length === 0) {
    return (
      <div className="text-center mt-12">
        <p className="text-lg font-bold">Belum ada renungan.</p>
      </div>
    );
  }

  const totalPages = Math.ceil(data.posts.length / 9);

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-16 mt-12">
        <PostList data={data} jenis="renungan" />
      </div>
      <PostPagination totalPages={totalPages} />
    </>
  );
}
