"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ConsentField } from "@/components/consent-field";

export function MerchCatalog({ products }) {
  const [category, setCategory] = useState("Все");
  const [kids, setKids] = useState(false);
  const [size, setSize] = useState("Все");
  const [season, setSeason] = useState("Все");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const categories = ["Все", ...new Set(products.map((product) => product.category))];
  const sizes = ["Все", ...new Set(products.flatMap((product) => product.sizes))];
  const seasons = ["Все", ...new Set(products.map((product) => product.season))];
  const visible = useMemo(() => products.filter((product) =>
    (category === "Все" || product.category === category) &&
    (!kids || product.kids) &&
    (size === "Все" || product.sizes.includes(size)) &&
    (season === "Все" || product.season === season)), [category, kids, products, season, size]);
  const cartProducts = cart.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const total = cartProducts.reduce((sum, product) => sum + product.price, 0);

  function addToCart(product) {
    setCart((current) => [...current, product.id]);
    setOrdered(false);
  }

  return <div className="merch-layout">
    <aside className="merch-filters">
      <div><span>Категория</span>{categories.map((item) => <button className={category === item ? "active" : ""} type="button" onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
      <label><input type="checkbox" checked={kids} onChange={(event) => setKids(event.target.checked)} /> Только детские товары</label>
      <label className="merch-select"><span>Размер</span><select className="field" value={size} onChange={(event) => setSize(event.target.value)}>{sizes.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
      <label className="merch-select"><span>Сезон</span><select className="field" value={season} onChange={(event) => setSeason(event.target.value)}>{seasons.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
    </aside>
    <div>
      <div className="merch-toolbar"><p>Найдено товаров: {visible.length}</p><button type="button" onClick={() => setCartOpen(true)}>Корзина · {cart.length}</button></div>
      <div className="product-grid">{visible.map((product) => <article className="product-card" key={product.id}>
        <div className="product-image"><Image src={product.image} alt={product.title} fill sizes="(max-width: 760px) 100vw, 16vw" /></div>
        <div className="product-copy"><span>{product.category} · {product.gender}</span><h2><Link href={`/merch/${product.slug}`}>{product.title}</Link></h2><strong>{product.price.toLocaleString("ru-RU")} ₽</strong><p>Размеры: {product.sizes.join(" · ")}</p><div className="product-actions"><button className="button button-dark" type="button" onClick={() => addToCart(product)}>В корзину</button><Link className="text-link" href={`/merch/${product.slug}`}>Подробнее</Link></div></div>
      </article>)}</div>
    </div>
    {cartOpen ? <div className="cart-backdrop" role="presentation" onMouseDown={() => setCartOpen(false)}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Корзина" onMouseDown={(event) => event.stopPropagation()}>
      <div className="cart-head"><div><span>Ваш заказ</span><h2>Корзина</h2></div><button type="button" aria-label="Закрыть корзину" onClick={() => setCartOpen(false)}>×</button></div>
      {ordered ? <div className="cart-success"><h3>Заказ сформирован</h3><p>Мы получили контактные данные и состав заказа. Менеджер свяжется с вами для подтверждения оплаты и доставки.</p></div> : cartProducts.length ? <>
        <div className="cart-items">{cartProducts.map((product, index) => <div key={`${product.id}-${index}`}><span>{product.title}</span><strong>{product.price.toLocaleString("ru-RU")} ₽</strong><button type="button" onClick={() => setCart((current) => current.filter((_, itemIndex) => itemIndex !== index))}>Удалить</button></div>)}</div>
        <strong className="cart-total">Итого: {total.toLocaleString("ru-RU")} ₽</strong>
        <form className="cart-form" onSubmit={(event) => { event.preventDefault(); setOrdered(true); }}>
          <label><span>Фамилия</span><input className="field" name="lastName" required /></label><label><span>Имя</span><input className="field" name="firstName" required /></label><label><span>Отчество</span><input className="field" name="middleName" required /></label><label><span>Номер телефона</span><input className="field" name="phone" type="tel" required /></label><label><span>Почта</span><input className="field" name="email" type="email" required /></label>
          <ConsentField className="field-wide" /><button className="button button-dark" type="submit">Оформить заказ</button>
        </form>
      </> : <p className="empty-state">В корзине пока нет товаров.</p>}
    </aside></div> : null}
  </div>;
}
