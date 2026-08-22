import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, CalendarIcon, MapPinIcon } from "@/components/icons";
import { events, getEvent } from "@/lib/content";

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  return {
    title: event.title,
    description: `${event.title}: ${event.date}, ${event.place}. Дистанции и информация о событии.`,
  };
}

export default async function EventPage({ params }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  return (
    <>
      <section className="detail-hero page-gutter">
        <Image
          src={event.image}
          alt={`${event.title} — спортивное событие`}
          fill
          priority
          sizes="100vw"
        />
        <div className="detail-hero-content">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/events">События</Link>
          </div>
          <div>
            <span className="status-pill">
              <i className={`status-dot status-${event.status}`} />
              {event.statusLabel}
            </span>
            <h1 className="detail-title">{event.title}</h1>
            <div className="detail-meta">
              <span>
                <CalendarIcon />
                {event.date}
              </span>
              <span>
                <MapPinIcon />
                {event.place}
              </span>
              <span>{event.format}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-content page-gutter">
        <div className="detail-intro">
          <span className="eyebrow eyebrow-dark">Событие сезона</span>
          <h2>Твоя дистанция начинается здесь</h2>
          <p className="mb-5">
            {event.title} объединяет спортивный вызов, атмосферу большого
            праздника и красоту северного маршрута. Страница показывает
            направление будущего полноценного раздела события.
          </p>
          <Link className="button button-dark" href="/contacts">
            Задать вопрос <ArrowIcon />
          </Link>
        </div>
        <div>
          <span className="eyebrow eyebrow-dark">Дистанции</span>
          <h2 className="content-heading">Выбери свой ритм</h2>
          <div className="distance-panel">
            {event.distances.map((distance, index) => (
              <div className="distance-row" key={distance}>
                <strong>{distance}</strong>
                <span>
                  {index < 2
                    ? "Детский старт"
                    : index === event.distances.length - 1
                      ? "Главная дистанция"
                      : "Открытая дистанция"}
                </span>
                <small>
                  {index < 2
                    ? "для юных участников"
                    : "маршрут и условия уточняются"}
                </small>
              </div>
            ))}
          </div>
          <div className="map-placeholder">
            <Image
              src="/media/map.png"
              alt="Карта маршрута"
              fill
              priority
              sizes="100vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
