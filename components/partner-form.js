"use client";

import { useState } from "react";
import { ConsentField } from "./consent-field";

export function PartnerForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="form-success" role="status"><span className="eyebrow eyebrow-dark">Предложение принято</span><h2 className="content-heading">Спасибо за интерес</h2><p className="prose">Менеджер партнёрских проектов изучит предложение и свяжется с вами по указанным контактам.</p><button className="button button-outline" type="button" onClick={() => setSent(false)}>Вернуться к форме</button></div>;
  return <form className="partner-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
    <label><span>Компания</span><input className="field" name="company" required /></label>
    <label><span>Контактное лицо</span><input className="field" name="name" required /></label>
    <label><span>Телефон</span><input className="field" name="phone" type="tel" required /></label>
    <label><span>Email</span><input className="field" name="email" type="email" required /></label>
    <label className="field-wide"><span>Формат сотрудничества</span><select className="field" name="format" defaultValue=""><option value="" disabled>Выберите вариант</option><option>Генеральное партнёрство</option><option>Партнёр события</option><option>Информационная поддержка</option><option>Товары и сервисы</option></select></label>
    <label className="field-wide"><span>Расскажите о предложении</span><textarea className="field" name="message" rows="5" required /></label>
    <ConsentField className="field-wide" />
    <button className="button button-dark field-wide" type="submit">Отправить предложение</button>
  </form>;
}
