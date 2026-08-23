"use client";

import { useState } from "react";
import { PostCard } from "./post-card";

const PAGE_SIZE = 3;

export function PostArchive({ posts }) {
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(posts.length / PAGE_SIZE);
  const visible = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="post-archive-list">{visible.map((post) => <PostCard post={post} key={post.slug} />)}</div>
      <nav className="pagination" aria-label="Страницы публикаций">
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <button className={number === page ? "active" : ""} type="button" aria-current={number === page ? "page" : undefined} onClick={() => setPage(number)} key={number}>{String(number).padStart(2, "0")}</button>
        ))}
      </nav>
    </>
  );
}
