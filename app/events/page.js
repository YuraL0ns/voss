import { EventCard } from "@/components/event-card";
import { events } from "@/lib/content";

export const metadata = {
  title: "События",
  description: "Календарь спортивных событий ВоСС в Вологодской области.",
};

export default function EventsPage() {
  return (
    <>
      <section className="page-hero page-gutter">
        <div>
          <span className="eyebrow">Календарь ВоСС</span>
          <h1 className="page-title">События</h1>
        </div>
        <p>
          Выбирай шоссейный старт, зимний трейл или большое семейное
          приключение. У каждого события — свой характер и общий финиш.
        </p>
      </section>
      <section className="page-section page-gutter">
        <div className="filter-row" aria-label="Фильтры событий">
          <button className="filter-chip active" type="button">Все события</button>
          <button className="filter-chip" type="button">Трейлы</button>
          <button className="filter-chip" type="button">Шоссе</button>
          <button className="filter-chip" type="button">Семейные</button>
          <button className="filter-chip" type="button">Прошедшие</button>
        </div>
        <div className="event-grid">
          {events.map((event) => <EventCard event={event} key={event.slug} />)}
        </div>
      </section>
    </>
  );
}
