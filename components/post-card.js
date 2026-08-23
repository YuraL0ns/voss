import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./icons";

export function PostCard({ post, compact = false }) {
  return (
    <Link className={`post-row ${compact ? "post-row-compact" : ""}`} href={`/posts/${post.slug}`}>
      <div className="post-row-image">
        <Image src={post.cardImage || post.image} alt="" fill sizes="(max-width: 760px) 100vw, 42vw" />
      </div>
      <div className="post-row-copy">
        <div className="post-meta"><span>{post.category}</span><time>{post.date}</time></div>
        <h2>{post.title}</h2>
        <span className="post-row-action">Читать публикацию <ArrowIcon /></span>
      </div>
    </Link>
  );
}
