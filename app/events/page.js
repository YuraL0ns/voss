import { EventArchive } from "@/components/event-archive";
import { getOrderedEvents } from "@/lib/content";

export const metadata = {
  title: "События",
  description: "Календарь спортивных событий ВоСС в Вологодской области.",
};

export default function EventsPage() {
  const events = getOrderedEvents();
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
        <EventArchive events={events} />
      </section>
    </>
  );
}
