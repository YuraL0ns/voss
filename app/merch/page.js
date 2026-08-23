import { MerchCatalog } from "@/components/merch-catalog";
import { products } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Магазин ВоСС", description: "Фирменная спортивная одежда и аксессуары ВоСС." };

export default function MerchPage() {
  const promotedProducts = products.filter((product) => product.isPromoted).slice(0, 3);
  return (
    <>
      <section className="page-hero merch-hero page-gutter"><div><span className="eyebrow">Фирменная коллекция</span><h1 className="page-title">Магазин</h1></div><p>Одежда для тренировок, стартов и дней, когда движение остаётся с тобой вне дистанции.</p></section>
      <section className="shop-showcase page-gutter">
        <div className="shop-showcase-heading"><div><span className="eyebrow eyebrow-dark">Выбор ВоСС</span><h2 className="content-heading">Предложение недели</h2></div><p>Подборка формируется редакцией магазина. Здесь может быть один главный товар или до трёх актуальных предложений.</p></div>
        <div className={`shop-showcase-grid featured-count-${promotedProducts.length}`}>{promotedProducts.map((product) => <Link href={`/merch/${product.slug}`} className="shop-showcase-card" key={product.id}>
          <Image src={product.image} alt={product.title} fill sizes={promotedProducts.length === 1 ? "100vw" : "(max-width: 760px) 100vw, 34vw"} />
          <span className="shop-showcase-shade" />
          <div><small>{product.category}</small><h3>{product.title}</h3><strong>{product.price.toLocaleString("ru-RU")} ₽</strong></div>
        </Link>)}</div>
      </section>
      <section className="page-section page-gutter"><MerchCatalog products={products} /></section>
      <section className="product-info page-gutter"><div><span>Оплата</span><p>Оплатить заказ можно по счёту, через СБП или при получении товара.</p></div><div><span>Доставка</span><p>Доставляем заказы по всей России. Условия и сроки уточняются при оформлении.</p></div></section>
    </>
  );
}
