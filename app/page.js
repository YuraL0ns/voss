import Image from "next/image";
import Link from "next/link";
import {
  ArrowIcon,
  CalendarIcon,
  MapPinIcon,
} from "@/components/icons";
import { EventCard } from "@/components/event-card";
import { eventStories, getFeaturedEvent, getOrderedEvents, posts } from "@/lib/content";
import SliderHome from "@/components/slider-home";
import { PostCard } from "@/components/post-card";
import { ConsentField } from "@/components/consent-field";

export default function HomePage() {
  const orderedEvents = getOrderedEvents();
  const featuredEvent = getFeaturedEvent();
  return (
    <>
      <section className="hero-grid page-gutter">
        <div className="hero-copy grain-panel">
          <div className="eyebrow">Спортивное движение региона</div>
          <h1 className="display-title">Живи.<span>Беги.</span>Достигай.</h1>
          <p className="hero-lead">
            ВоСС объединяет людей, города и поколения через большие спортивные
            события Вологодской области.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" href="/events">
              Найти старт <ArrowIcon />
            </Link>
            <Link className="text-link text-link-light" href="/about">
              Познакомиться с ВоСС
            </Link>
          </div>
        </div>

        <Link className="hero-event" href={`/events/${featuredEvent.slug}`}>
          <Image
            src={featuredEvent.image}
            alt="Участники спортивного старта ВоСС"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 62vw"
          />
          <div className="hero-event-overlay" />
          <div className="hero-event-top">
            <span className="status-pill">
              <i className="status-dot status-open" /> Регистрация открыта
            </span>
            <span className="event-index">01 / {String(orderedEvents.length).padStart(2, "0")}</span>
          </div>
          <div className="hero-event-bottom">
            <div className="hero-event-date">
              <strong>{featuredEvent.day}</strong>
              <span>
                {featuredEvent.month}
                <br />
                2026
              </span>
            </div>
            <div>
              <span className="event-format">{featuredEvent.format}</span>
              <h2>{featuredEvent.title}</h2>
            </div>
            <span className="round-arrow">
              <ArrowIcon />
            </span>
          </div>
        </Link>

      </section>

      <section className="section page-gutter">
        <div className="section-heading">
          <div>
            <span className="eyebrow eyebrow-dark">Календарь 2026</span>
            <h2>
              Твоя дорога
              <br />к стартам
            </h2>
          </div>
          <p>
            Выбирай свой формат — от семейного забега до большого трейлового
            приключения.
          </p>
          <Link className="button button-outline" href="/events">
            Все события <ArrowIcon />
          </Link>
        </div>
        <div className="event-grid">
          {orderedEvents.map((event) => (
            <EventCard event={event} key={event.slug} />
          ))}
        </div>
      </section>

      <section className="manifesto page-gutter">
        <div className="manifesto-copy">
          <span className="eyebrow">ВоСС — это больше, чем бег</span>
          <p>
            Мы создаём пространство, где первый километр так же важен, как
            личный рекорд. Где на одном старте встречаются дети, опытные
            спортсмены, семьи и целые города.
          </p>
          <Link className="button button-dark" href="/about">
            Наша история <ArrowIcon />
          </Link>
        </div>
        <div className="manifesto-stats">
          <article>
            <strong>9</strong>
            <span>лет движения</span>
          </article>
          <article>
            <strong>2017</strong>
            <span>начало работы ВоСС</span>
          </article>
          <article>
            <strong>8</strong>
            <span>стартов в сезоне</span>
          </article>
          <article>
            <strong>200+</strong>
            <span>городов России</span>
          </article>
          <article>
            <strong>4+</strong>
            <span>лет самому юному участнику</span>
          </article>
        </div>
      </section>

      <section className="community-grid page-gutter">
        <div className="community-photo">
          <Image
            src="/media/events/north.webp"
            alt="Спортивное событие на Русском Севере"
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          <span className="vertical-caption">Душа Русского Севера</span>
        </div>
        <div className="community-copy">
          <span className="eyebrow eyebrow-dark">Сообщество</span>
          <h2>Здесь всегда есть с кем бежать</h2>
          <p>
            Воскресные пробежки, общий чат, команда волонтёров и амбассадоры —
            выбирай свой способ стать частью ВоСС.
          </p>
          <div className="community-links">
            <Link href="/ambassadors">
              <span>01</span>Амбассадоры
              <ArrowIcon />
            </Link>
            <a href="https://vk.com/voss35" target="_blank" rel="noreferrer">
              <span>02</span>Беговой чат
              <ArrowIcon />
            </a>
            <Link href="/volunteer">
              <span>03</span>Стать волонтёром
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="history-section page-gutter">
        <div className="section-heading compact"><div><span className="eyebrow eyebrow-dark">Как это было</span><h2>Истории наших стартов</h2></div><Link className="button button-outline" href="/posts">Все материалы <ArrowIcon /></Link></div>
        <div className="history-grid">{eventStories.map((story) => <article className="history-card" key={`${story.title}-${story.meta}`}><Image src={story.image} alt={story.title} fill sizes="(max-width:760px) 50vw, 25vw" /><div><span>{story.meta}</span><h3>{story.title}</h3></div></article>)}</div>
      </section>

      <SliderHome />

      <section className="section page-gutter">
        <div className="section-heading compact">
          <div>
            <span className="eyebrow eyebrow-dark">Журнал движения</span>
            <h2>
              Люди. Маршруты.
              <br />
              Истории.
            </h2>
          </div>
          <Link className="button button-outline" href="/posts">
            Все публикации <ArrowIcon />
          </Link>
        </div>
        <div className="post-list-home">
          {posts.slice(0, 3).map((post) => <PostCard compact post={post} key={post.slug} />)}
        </div>
      </section>

      <section className="contact-strip page-gutter">
        <div>
          <span className="eyebrow">Есть вопрос?</span>
          <h2>
            Напиши нам.
            <br />
            Мы на связи.
          </h2>
          <p>
            Оставь номер телефона — команда ВоСС свяжется с тобой и ответит на
            вопросы.
          </p>
        </div>
        <div>
          <form className="contact-strip-form">
            <label className="contact-strip-field">
              <span>Имя</span>
              <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                autoComplete="name"
                required
              />
            </label>

            <label className="contact-strip-field">
              <span>Номер телефона</span>
              <input
                type="tel"
                name="phone"
                placeholder="+7 900 000-00-00"
                autoComplete="tel"
                required
              />
            </label>

            <div className="contact-strip-form-bottom">
              <ConsentField className="contact-strip-consent" />

              <button className="button button-light" type="submit">
                Отправить
                <ArrowIcon />
              </button>
            </div>
          </form>
        </div>

        <div className="contact-strip-details">
          <span>
            <CalendarIcon />
            Пн–Пт, 09:00–17:00
          </span>
          <span>
            <MapPinIcon />
            Вологда · Вологодская область
          </span>
        </div>
        <Link className="button button-light" href="/contacts">
          Все контакты <ArrowIcon />
        </Link>
      </section>
    </>
  );
}
