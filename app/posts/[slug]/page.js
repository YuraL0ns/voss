import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.title } : {};
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="article-shell">
      <div className="breadcrumbs"><Link href="/">Главная</Link><span>/</span><Link href="/posts">Публикации</Link></div>
      <span className="eyebrow eyebrow-dark">{post.category} · {post.date}</span>
      <h1>{post.title}</h1>
      <p className="article-lead">Истории участников, маршруты и практические советы помогают лучше подготовиться к старту и почувствовать атмосферу событий ВоСС.</p>
      <div className="article-image"><Image src={post.heroImage || post.image} alt="" fill priority sizes="100vw" /></div>
      <div className="article-body">
        <p>Хороший старт начинается задолго до линии старта. Он начинается с понятной информации, честного выбора дистанции и ощущения, что рядом есть сообщество, готовое поддержать.</p>
        <h2>Начни с собственного ритма</h2>
        <p>Не нужно ориентироваться на чужой результат. Оцени регулярность тренировок, покрытие маршрута и время, которое ты готов провести на дистанции. Первый финиш должен оставить желание вернуться.</p>
        <h2>Собери поддержку</h2>
        <p>Приходи на открытую тренировку, познакомься с амбассадорами или возьми с собой друга. У большого спортивного события особенно сильная энергия, когда ты разделяешь её с другими.</p>
      </div>
    </article>
  );
}
