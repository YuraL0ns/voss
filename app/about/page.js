import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export const metadata = {
  title: "О нас",
  description: "ВоСС — сообщество спортивных событий Вологодской области.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-gutter">
        <div>
          <span className="eyebrow">С 2017 года</span>
          <h1 className="page-title">О ВоСС</h1>
        </div>
        <p>
          Сообщество спортивных событий Вологодской области — организатор
          масштабных стартов и открытая среда для людей любого возраста.
        </p>
      </section>
      <section className="page-section page-gutter">
        <div className="about-grid">
          <article className="about-story">
            <span className="eyebrow eyebrow-dark">Наша история</span>
            <h2>Девять лет объединяем регион движением</h2>
            <p className="prose">
              ВоСС проводит полумарафон «Бегущая Вологда», этап ЗаБег.РФ,
              серию стартов «Русский Север», благотворительные забеги и другие
              спортивные активности. На одном старте встречаются малыши,
              опытные спортсмены, команды и те, кто только пробует свои силы.
            </p>
            <Link className="button button-dark" href="/events">Увидеть события <ArrowIcon /></Link>
          </article>
          <div className="about-photo"><Image src="/media/events/hero.jpg" alt="Участники события ВоСС" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
        </div>
      </section>
      <section className="page-section page-gutter">
        <span className="eyebrow eyebrow-dark">Что для нас важно</span>
        <h2 className="content-heading">Спорт как часть жизни региона</h2>
        <div className="value-grid">
          {[
            ["01", "Открытость", "Старт должен быть понятным и доступным для новичка и опытного участника."],
            ["02", "Единство", "Объединяем людей разных поколений, городов и возможностей."],
            ["03", "Характер", "Уважаем силу, традиции и живую энергию Русского Севера."],
            ["04", "Забота", "Продумываем путь участника от первого вопроса до финишной фотографии."],
          ].map(([index, title, text]) => <article className="value-card" key={index}><strong>{index}</strong><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
    </>
  );
}
