import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/product-details";
import { products } from "@/lib/content";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const product = products.find((item) => item.slug === slug); return product ? { title: product.title, description: `${product.title} — товар из фирменного магазина ВоСС.` } : {}; }

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  return <>
    <article className="product-detail page-gutter"><div className="product-detail-image"><Image src={product.image} alt={product.title} fill priority sizes="(max-width: 800px) 100vw, 52vw" /></div><ProductDetails product={product} /></article>
    {related.length ? <section className="related-products page-gutter"><span className="eyebrow eyebrow-dark">Похожие товары</span><h2>Может подойти</h2><div>{related.map((item) => <Link href={`/merch/${item.slug}`} key={item.id}><div className="related-product-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 760px) 100vw, 25vw" /></div><span>{item.category}</span><strong>{item.title}</strong><small>{item.price.toLocaleString("ru-RU")} ₽</small></Link>)}</div></section> : null}
  </>;
}
