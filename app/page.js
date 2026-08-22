import Image from "next/image";
import Link from "next/link";
import {
  ArrowIcon,
  BirdPattern,
  CalendarIcon,
  MapPinIcon,
} from "@/components/icons";
import { EventCard } from "@/components/event-card";
import { events, posts } from "@/lib/content";
import SliderHome from "@/components/slider-home";

const preventDefault = (event) => {
  event.preventDefault();
};

export default function HomePage() {
  return (
    <>
      <section className="hero-grid page-gutter">
        <div className="hero-copy grain-panel">
          <div className="eyebrow">Спортивное движение региона</div>
          <h1 className="display-title">
            Север
            <span>движется</span>
            вместе
          </h1>
          <p className="hero-lead">
            ВоСС объединяет людей, города и поколения через большие спортивные
            события Вологодской области.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" href="/events">
              Выбрать старт <ArrowIcon />
            </Link>
            <Link className="text-link text-link-light" href="/about">
              Познакомиться с ВоСС
            </Link>
          </div>
          <BirdPattern className="hero-bird" />
        </div>

        <Link className="hero-event" href={`/events/${events[0].slug}`}>
          <Image
            src={events[0].image}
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
            <span className="event-index">01 / 05</span>
          </div>
          <div className="hero-event-bottom">
            <div className="hero-event-date">
              <strong>11</strong>
              <span>
                июля
                <br />
                2026
              </span>
            </div>
            <div>
              <span className="event-format">Трейл · Центр YES</span>
              <h2>ЛетоТрейл</h2>
            </div>
            <span className="round-arrow">
              <ArrowIcon />
            </span>
          </div>
        </Link>

        <div className="hero-note">
          <span className="hero-note-mark">9</span>
          <p>лет создаём события, которые становятся частью истории региона</p>
        </div>
      </section>

      <SliderHome />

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
          {events.slice(0, 4).map((event, index) => (
            <EventCard event={event} featured={index === 0} key={event.slug} />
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
            <strong>6</strong>
            <span>стартов в сезоне</span>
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
            <a href="https://t.me/" target="_blank" rel="noreferrer">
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
        <div className="post-grid">
          {posts.map((post, index) => (
            <Link
              className={`post-card post-card-${index + 1}`}
              href={`/posts/${post.slug}`}
              key={post.slug}
            >
              <div className="post-image">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 40vw"
                />
              </div>
              <div className="post-meta">
                <span>{post.category}</span>
                <time>{post.date}</time>
              </div>
              <h3>{post.title}</h3>
              <span className="post-arrow">
                <ArrowIcon />
              </span>
            </Link>
          ))}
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
              <label className="contact-strip-consent">
                <input type="checkbox" name="consent" required />

                <span>Принимаю условия обработки персональных данных</span>
              </label>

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
