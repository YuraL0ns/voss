"use client";

import { useState } from "react";
import { ArrowIcon } from "./icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return sent ? (
    <div role="status">
      <span className="eyebrow eyebrow-dark">Демо-состояние</span>
      <h2 className="content-heading">Сообщение готово</h2>
      <p className="prose">В рабочей версии оно будет отправлено в единую CRM.</p>
      <button className="button button-outline" type="button" onClick={() => setSent(false)}>Вернуться к форме</button>
    </div>
  ) : (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      <label><span className="sr-only">Имя</span><input className="field" name="name" placeholder="Ваше имя" required /></label>
      <label><span className="sr-only">Email</span><input className="field" type="email" name="email" placeholder="Email" required /></label>
      <label><span className="sr-only">Тема</span><select className="field" name="topic" defaultValue=""><option value="" disabled>Тема обращения</option><option>Вопрос о событии</option><option>Партнёрство</option><option>Волонтёрство</option></select></label>
      <label><span className="sr-only">Сообщение</span><textarea className="field" name="message" placeholder="Расскажите подробнее" required /></label>
      <button className="button button-dark" type="submit">Показать результат <ArrowIcon /></button>
    </form>
  );
}
