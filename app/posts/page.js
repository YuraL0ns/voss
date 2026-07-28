import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { posts } from "@/lib/content";

export const metadata = {
  title: "Публикации",
  description: "Новости, истории и полезные материалы сообщества ВоСС.",
};

export default function PostsPage() {
  return (
    <>
      <section className="page-hero page-gutter">
        <div><span className="eyebrow">Журнал ВоСС</span><h1 className="page-title">Публикации</h1></div>
        <p>Подготовка к стартам, маршруты Русского Севера и истории людей, которые создают движение вместе с нами.</p>
      </section>
      <section className="page-section page-gutter">
        <div className="post-grid">
          {posts.map((post, index) => (
            <Link className={`post-card post-card-${index + 1}`} href={`/posts/${post.slug}`} key={post.slug}>
              <div className="post-image"><Image src={post.image} alt="" fill sizes="(max-width: 760px) 100vw, 40vw" /></div>
              <div className="post-meta"><span>{post.category}</span><time>{post.date}</time></div>
              <h2>{post.title}</h2><span className="post-arrow"><ArrowIcon /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
