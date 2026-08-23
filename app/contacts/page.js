import { ContactForm } from "@/components/contact-form";
import { ArrowIcon, CalendarIcon } from "@/components/icons";

export const metadata = {
  title: "Контакты",
  description: "Контакты Вологодского сообщества спортивных событий ВоСС.",
};

export default function ContactsPage() {
  return (
    <>
      <section className="page-hero page-gutter">
        <div>
          <span className="eyebrow">Мы рядом</span>
          <h1 className="page-title">Контакты</h1>
        </div>
        <p>
          Вопрос о старте, идея партнёрства или желание помочь команде?
          Выбери удобный канал связи — команда ответит на вопрос и поможет найти нужную информацию.
        </p>
      </section>
      <section className="page-section page-gutter">
        <div className="contact-card-grid">
          <article className="contact-card blue">
            <span>Социальная сеть</span>
            <a href="https://vk.com/voss35" target="_blank" rel="noreferrer">
              <div className="contact-card-main"><div className="contact-icon">VK</div><h2>ВКонтакте</h2></div><ArrowIcon />
            </a>
          </article>
          <article className="contact-card">
            <span>Беговое сообщество</span>
            <a href="https://vk.com/voss35" target="_blank" rel="noreferrer">
              <div className="contact-card-main"><div className="contact-icon">TG</div><h2>Telegram</h2></div><ArrowIcon />
            </a>
          </article>
          <article className="contact-card red schedule-card">
            <span>График команды</span>
            <div className="contact-card-main"><div className="contact-icon"><CalendarIcon /></div><h2>Время работы</h2></div>
            <dl className="work-schedule">
              <div><dt>Понедельник — пятница</dt><dd>09:00–17:00</dd></div>
              <div><dt>Суббота</dt><dd>Выходной</dd></div>
              <div><dt>Воскресенье</dt><dd>Выходной</dd></div>
            </dl>
          </article>
          <article className="contact-card max-card">
            <span>Мессенджер</span>
            <a href="https://vk.com/voss35" target="_blank" rel="noreferrer">
              <div className="contact-card-main"><div className="contact-icon">MAX</div><h2>Макс</h2></div><ArrowIcon />
            </a>
          </article>
        </div>
      </section>
      <section className="contact-form page-gutter">
        <div>
          <span className="eyebrow eyebrow-dark">Обратная связь</span>
          <h2 className="content-heading">Давай обсудим</h2>
          <p className="prose">Опишите вопрос подробнее и оставьте контакты для ответа команды ВоСС.</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
