"use client";

import { useState } from "react";
import { ArrowIcon } from "./icons";

export function VolunteerForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="eyebrow eyebrow-dark">Заявка заполнена</span>
        <h2 className="content-heading">Спасибо за желание помочь</h2>
        <p className="prose">
          Это демонстрационный режим. В рабочей версии заявка поступит
          координатору волонтёров.
        </p>
        <button className="button button-outline" type="button" onClick={() => setSent(false)}>
          Заполнить ещё раз
        </button>
      </div>
    );
  }

  return (
    <form className="volunteer-form-fields" onSubmit={handleSubmit}>
      <label>
        <span>Имя</span>
        <input className="field" name="firstName" autoComplete="given-name" required />
      </label>
      <label>
        <span>Фамилия</span>
        <input className="field" name="lastName" autoComplete="family-name" required />
      </label>
      <label>
        <span>Город</span>
        <input className="field" name="city" autoComplete="address-level2" required />
      </label>
      <label>
        <span>Номер телефона</span>
        <input className="field" name="phone" type="tel" autoComplete="tel" placeholder="+7 900 000-00-00" required />
      </label>
      <label className="field-wide">
        <span>Email</span>
        <input className="field" name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field-wide">
        <span>Почему вы хотите стать волонтёром?</span>
        <textarea className="field" name="reason" rows="5" required />
      </label>
      <label className="consent-field field-wide">
        <input name="consent" type="checkbox" required />
        <span>Согласен на обработку персональных данных</span>
      </label>
      <button className="button button-dark field-wide" type="submit">
        Отправить заявку <ArrowIcon />
      </button>
    </form>
  );
}
