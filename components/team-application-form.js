"use client";

import { ConsentField } from "./consent-field";

export function TeamApplicationForm() {
  return (
    <form className="team-application-form" onSubmit={(event) => event.preventDefault()}>
      <label><span>Имя и фамилия</span><input className="field" name="name" required /></label>
      <label><span>Город</span><input className="field" name="city" required /></label>
      <label><span>Телефон</span><input className="field" name="phone" type="tel" required /></label>
      <label><span>Email</span><input className="field" name="email" type="email" required /></label>
      <label><span>Направление</span><select className="field" name="direction" defaultValue=""><option value="" disabled>Выберите направление</option><option>Организация событий</option><option>Сервис участников</option><option>Медиа и SMM</option><option>Техническая команда</option></select></label>
      <label><span>Чем хотите быть полезны?</span><textarea className="field" name="message" rows="4" required /></label>
      <ConsentField />
      <button className="button button-light" type="submit">Хочу в команду</button>
    </form>
  );
}
