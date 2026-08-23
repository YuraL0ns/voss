import { VolunteerForm } from "@/components/volunteer-form";

export const metadata = {
  title: "Стать волонтёром",
  description:
    "Присоединиться к команде волонтёров спортивных событий ВоСС.",
};

const tasks = [
  "Стартово-финишная зона",
  "Безопасность и навигация на дистанции",
  "Работа на пунктах питания",
  "Камера хранения и сервис участников",
  "Помощь в спортивном городке",
];

const benefits = [
  "Волонтёрские часы на Добро.рф",
  "Питание во время события",
  "Благодарности и памятные подарки",
  "Трансфер до места проведения и обратно",
];

export default function VolunteerPage() {
  return (
    <>
      <section className="page-hero volunteer-hero page-gutter">
        <div>
          <span className="eyebrow">Стань частью команды</span>
          <h1 className="page-title">Волонтёры</h1>
        </div>
        <p>
          За каждым ярким стартом стоят люди, которые встречают участников,
          подсказывают направление и создают атмосферу события.
        </p>
      </section>

      <section className="volunteer-intro page-gutter">
        <div>
          <span className="eyebrow eyebrow-dark">Кому мы рады</span>
          <h2 className="content-heading">Ответственным и энергичным помощникам</h2>
        </div>
        <div className="volunteer-lists">
          <div>
            <h3>Где нужна помощь</h3>
            <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </div>
          <div>
            <h3>Что предлагаем</h3>
            <ul>{benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="volunteer-form-section page-gutter">
        <div>
          <span className="eyebrow eyebrow-dark">Анкета волонтёра</span>
          <h2 className="content-heading">Расскажите о себе</h2>
          <p className="prose">
            Координатор свяжется с вами перед ближайшим событием и расскажет
            о доступных задачах.
          </p>
        </div>
        <VolunteerForm />
      </section>
    </>
  );
}
