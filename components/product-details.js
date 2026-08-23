"use client";

import { useState } from "react";

const tabs = {
  description: ["Описание", "Функциональная модель для тренировок, спортивных стартов и повседневного движения."],
  delivery: ["Доставка", "Доставка по всей России или самовывоз на мероприятиях ВоСС. Срок и стоимость подтверждаются при оформлении."],
  payment: ["Оплата", "Оплатить заказ можно по счёту, через СБП или при получении товара."],
};

export function ProductDetails({ product }) {
  const [tab, setTab] = useState("description");
  const [size, setSize] = useState(product.sizes[0]);
  return (
    <div className="product-details-copy">
      <span className="eyebrow eyebrow-dark">{product.category} · Артикул VOSS-{String(product.id).padStart(4, "0")}</span>
      <h1>{product.title}</h1><strong>{product.price.toLocaleString("ru-RU")} ₽</strong>
      <div className="size-picker"><span>Размер</span>{product.sizes.map((item) => <button className={size === item ? "active" : ""} type="button" onClick={() => setSize(item)} key={item}>{item}</button>)}</div>
      <button className="button button-dark" type="button">Добавить в корзину · {size}</button>
      <div className="product-tabs" role="tablist">{Object.entries(tabs).map(([key, [label]]) => <button className={tab === key ? "active" : ""} role="tab" aria-selected={tab === key} type="button" onClick={() => setTab(key)} key={key}>{label}</button>)}</div>
      <p className="product-tab-content">{tabs[tab][1]}</p>
    </div>
  );
}
