import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import { VkIcon } from "@/components/vk-icon";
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
          <Image
            src={person.image}
            alt={person.name}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 46vw"
          />
          <span>{person.fact}</span>
        </div>
        <div className="ambassador-profile-copy">
          <Link className="back-link" href="/ambassadors">
            ← Все амбассадоры
          </Link>
          <span className="eyebrow eyebrow-dark">{person.role}</span>
          <h1>{person.name}</h1>
          <p className="profile-lead">{person.note}</p>
          <blockquote>«{person.quote}»</blockquote>
        </div>
      </article>

      {person.vk && (
        <section className="ambassador-social page-gutter mt-10">
          <div>
            <span className="eyebrow eyebrow-dark">Социальные сети</span>

            <h2>Подписаться</h2>
          </div>

          <a
            className="ambassador-social-link"
            href={person.vk}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <span className="ambassador-social-icon"><VkIcon /></span>

              <div>
                <small>ВКонтакте</small>
                <strong>{person.name}</strong>
              </div>
            </div>

            <ArrowIcon />
          </a>
        </section>
      )}
    </>
  );
}
