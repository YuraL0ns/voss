import { PartnerForm } from "@/components/partner-form";

export const metadata = { title: "Стать партнёром", description: "Партнёрство со спортивными событиями ВоСС." };

export default function PartnersPage() {
  return <>
    <section className="page-hero partner-page-hero page-gutter"><div><span className="eyebrow">Создаём вместе</span><h1 className="page-title">Партнёрам</h1></div><p>Интегрируем бренд в спортивные события региона и создаём полезный опыт для участников.</p></section>
    <section className="partner-benefits page-gutter"><article><strong>01</strong><h2>Живая аудитория</h2><p>Участники, семьи, волонтёры и спортивные сообщества из разных городов России.</p></article><article><strong>02</strong><h2>Гибкий формат</h2><p>Генеральное партнёрство, отдельный старт, информационная или продуктовая поддержка.</p></article><article><strong>03</strong><h2>Измеримый результат</h2><p>Понятные размещения, активации и отчётность после завершения проекта.</p></article></section>
    <section className="partner-form-section page-gutter"><div><span className="eyebrow eyebrow-dark">Предложить сотрудничество</span><h2 className="content-heading">Давайте обсудим проект</h2><p className="prose">Заполните форму — команда подготовит подходящие варианты интеграции.</p></div><PartnerForm /></section>
  </>;
}
