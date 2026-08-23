import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { ambassadors } from "@/lib/content";

export const metadata = {
  title: "Амбассадоры проекта",
  description: "Люди, которые представляют движение ВоСС и вдохновляют выходить на старт.",
};

export default function AmbassadorsPage() {
  return (
    <>
      <section className="page-hero page-gutter">
        <div>
          <span className="eyebrow">Лица движения</span>
          <h1 className="page-title">Амбассадоры</h1>
        </div>
        <p>
          Они тренируются, путешествуют, поддерживают новичков и доказывают:
          в большом спортивном сообществе всегда найдётся место для твоей истории.
        </p>
      </section>
      <section className="page-section page-gutter">
        <div className="people-grid">
          {[...ambassadors].sort((a, b) => a.rank - b.rank).map((person) => (
            <Link className="person-card" href={`/ambassadors/${person.slug}`} key={person.name}>
              <Image src={person.image} alt={person.name} fill sizes="(max-width: 760px) 100vw, 33vw" />
              <div className="person-card-content">
                <span>{person.role}</span>
                <h2>{person.name}</h2>
                <p>{person.note}</p>
                <span className="person-card-link">История амбассадора <ArrowIcon /></span>
              </div>
            </Link>
          ))}
        </div>
        <div className="ambassador-cta">
          <h2>Стань голосом движения</h2>
          <div>
            <p>
              Амбассадор ВоСС делится опытом, поддерживает участников и помогает
              спортивной культуре региона становиться сильнее.
            </p>
            <Link className="button button-light" href="/contacts">Узнать об участии <ArrowIcon /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
