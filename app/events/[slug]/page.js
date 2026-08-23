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

      <div className="event-page-layout page-gutter">
      <div className="event-page-main">
      <section className="detail-content" id="overview">
        <div className="detail-intro">
          <span className="eyebrow eyebrow-dark">Событие сезона</span>
          <h2>Твоя дистанция начинается здесь</h2>
          <p className="mb-5">
            {event.title} объединяет спортивный вызов, атмосферу большого
            праздника и красоту северного маршрута. Здесь собрана основная
            информация для подготовки к старту.
          </p>
          <Link className="button button-dark" href="/contacts">
            Задать вопрос <ArrowIcon />
          </Link>
        </div>
        <div id="distances">
          <span className="eyebrow eyebrow-dark">Дистанции</span>
          <h2 className="content-heading">Выбери свой ритм</h2>
          <div className="distance-panel">
            {event.distances.map((distance, index) => (
              <div className="distance-row" key={distance}>
                <strong>{distance}</strong>
                <Link
                  className="distance-register"
                  href={event.registrationLinks?.[distance] || event.registrationUrl || `/contacts?event=${event.slug}&distance=${encodeURIComponent(distance)}`}
                  aria-label={`Регистрация на дистанцию ${distance}`}
                >
                  Регистрация
                </Link>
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
      <section className="event-info-sections">
        <article className="event-info-card event-info-gallery" id="history">
          <div><span className="eyebrow">Как это было</span><h2>Прошлый старт в фотографиях</h2><p>Эмоции участников, маршрут и атмосфера события прошлого сезона.</p></div>
          <div className="event-gallery-image"><Image src="/media/events/hero.jpg" alt="Прошедший старт ВоСС" fill sizes="60vw" /></div>
        </article>
        <div className="event-info-grid">
          <article className="event-info-card" id="route"><span className="event-info-index">01</span><h2>Как добраться</h2><p>Точка старта, рекомендуемый маршрут на автомобиле и информация о трансфере будут доступны после публикации организатором.</p></article>
          <article className="event-info-card" id="stay"><span className="event-info-index">02</span><h2>Где остановиться</h2><p>Подборка гостиниц и партнёрских вариантов размещения рядом со стартовым городком.</p></article>
          <article className="event-info-card" id="program"><span className="event-info-index">03</span><h2>Программа</h2><ol><li><time>08:00</time> Открытие городка</li><li><time>09:30</time> Старт дистанций</li><li><time>14:00</time> Награждение</li></ol></article>
          <article className="event-info-card" id="documents"><span className="event-info-index">04</span><h2>Документы</h2><div className="event-files"><button type="button">Положение соревнования <span>PDF</span></button><button type="button">Согласие участника <span>DOCX</span></button><button type="button">Медицинская справка <span>PDF</span></button></div></article>
        </div>
      </section>
      </div>
      <aside className="event-toc"><span>На этой странице</span><nav><a href="#overview">О событии</a><a href="#distances">Дистанции и карта</a><a href="#history">Как это было</a><a href="#route">Как добраться</a><a href="#stay">Где остановиться</a><a href="#program">Программа</a><a href="#documents">Документы</a></nav></aside>
      </div>
    </>
  );
}
