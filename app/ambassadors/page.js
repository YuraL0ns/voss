import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { ambassadors, team } from "@/lib/content";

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
          {ambassadors.map((person) => (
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
      <section className="team-section page-gutter">
        <div className="section-heading team-heading">
          <div>
            <span className="eyebrow eyebrow-dark">Люди за стартовой линией</span>
            <h2>Команда проектов</h2>
          </div>
          <p>
            Каждый день эта команда превращает маршруты, идеи и сотни деталей
            в события, на которые хочется возвращаться.
          </p>
        </div>
        <div className="team-grid">
          {team.map((person, index) => (
            <article className="team-card" key={person.name}>
              <span className="team-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
