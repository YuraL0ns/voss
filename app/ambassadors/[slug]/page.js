import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import { ambassadors, getAmbassador } from "@/lib/content";

export function generateStaticParams() {
  return ambassadors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const person = getAmbassador(slug);

  if (!person) return {};

  return {
    title: `${person.name} — амбассадор ВоСС`,
    description: person.note,
  };
}

export default async function AmbassadorPage({ params }) {
  const { slug } = await params;
  const person = getAmbassador(slug);

  if (!person) notFound();

  return (
    <>
      <article className="ambassador-profile page-gutter">
        <div className="ambassador-profile-photo">
          <Image src={person.image} alt={person.name} fill priority sizes="(max-width: 900px) 100vw, 46vw" />
          <span>{person.fact}</span>
        </div>
        <div className="ambassador-profile-copy">
          <Link className="back-link" href="/ambassadors">← Все амбассадоры</Link>
          <span className="eyebrow eyebrow-dark">{person.role}</span>
          <h1>{person.name}</h1>
          <p className="profile-lead">{person.note}</p>
          <blockquote>«{person.quote}»</blockquote>
          <div className="profile-actions">
            <Link className="button button-dark" href="/events">Выбрать старт <ArrowIcon /></Link>
            <Link className="text-link" href="/contacts">Связаться с командой</Link>
          </div>
        </div>
      </article>
      <section className="profile-mission page-gutter">
        <span>Роль амбассадора</span>
        <p>
          Делиться опытом, поддерживать новичков и показывать, что спорт
          начинается не с результата, а с решения выйти на старт.
        </p>
      </section>
    </>
  );
}
