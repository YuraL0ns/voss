import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { TeamCard } from "@/components/team-card";
import { team } from "@/lib/content";

export const metadata = {
  title: "Команда ВоСС",
  description:
    "Люди, которые создают спортивные события Вологодского Спортивного Союза.",
};

export default function TeamPage() {
  return (
    <>
      <section className="page-hero page-gutter">
        <div>
          <span className="eyebrow">Люди за стартовой линией</span>
          <h1 className="page-title">Команда</h1>
        </div>
        <p>
          Мы проектируем маршруты, встречаем участников, обеспечиваем сервис
          и собираем сотни деталей в одно большое спортивное событие.
        </p>
      </section>

      <section className="team-section page-gutter">
        <div className="section-heading team-heading">
          <div>
            <span className="eyebrow eyebrow-dark">Команда проектов</span>
            <h2>Те, кто делает ВоСС</h2>
          </div>
          <p>
            Восемь направлений работы и одна общая задача — создавать события,
            на которые хочется возвращаться.
          </p>
        </div>
        <div className="team-grid">
          {team.map((person, index) => (
            <TeamCard person={person} index={index} key={person.name} />
          ))}
        </div>
      </section>

      <section className="team-contact page-gutter">
        <div>
          <span className="eyebrow">Работаем вместе</span>
          <h2>Есть идея для совместного проекта?</h2>
        </div>
        <Link className="button button-light" href="/contacts">
          Связаться с командой <ArrowIcon />
        </Link>
      </section>
    </>
  );
}
