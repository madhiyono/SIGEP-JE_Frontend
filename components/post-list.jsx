"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

// Library
import { dateFormatAgo } from "@/lib/helps";

// Components
import PostCard from "./post-card";

export default function PostList({ data, jenis }) {
  const searchParams = useSearchParams();
  const [showData, setShowData] = useState(data.posts.slice(0, 9));
  const [currentPage, setCurrentPage] = useState();

  useEffect(() => {
    setCurrentPage(Number(searchParams.get("page") || 1));
    setShowData(data.posts.slice(currentPage - 1, currentPage + 8));
  }, [currentPage, data, searchParams]);

  return (
    <>
      {showData.map((post) => {
        const formatedDate = dateFormatAgo(post.updated_at);
        return (
          <PostCard
            key={post.id_post}
            href={`/${jenis}/${post.id_post}`}
            image={post.gambar_post}
            title={post.judul_post}
            update_at={formatedDate}
            author={post.author.nama_lengkap}
          >
            {post.isi_post}
          </PostCard>
        );
      })}
    </>
  );
}
