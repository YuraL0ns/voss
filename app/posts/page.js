import { posts } from "@/lib/content";
import { PostArchive } from "@/components/post-archive";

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
        <PostArchive posts={posts} />
      </section>
    </>
  );
}
