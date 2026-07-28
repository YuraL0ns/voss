import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="page-hero page-gutter">
      <div><span className="eyebrow">Маршрут изменился</span><h1 className="page-title">404</h1></div>
      <div><p>Такой страницы нет, но впереди ещё много событий.</p><Link className="button button-light" href="/events">К событиям <ArrowIcon /></Link></div>
    </section>
  );
}
