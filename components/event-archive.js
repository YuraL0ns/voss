"use client";

import { useMemo, useState } from "react";
import { EventCard } from "./event-card";

const filters = [
  { id: "all", label: "Все события" },
  { id: "trail", label: "Трейлы" },
  { id: "road", label: "Шоссе" },
  { id: "family", label: "Семейные" },
  { id: "past", label: "Прошедшие" },
];

function matches(event, filter) {
  const format = event.format.toLowerCase();
  if (filter === "trail") return format.includes("трейл");
  if (filter === "road") return format.includes("город") || format.includes("полумарафон");
  if (filter === "family") return format.includes("семейн");
  if (filter === "past") return event.status === "closed";
  return true;
}

export function EventArchive({ events }) {
  const [filter, setFilter] = useState("all");
  const visible = useMemo(() => events.filter((event) => matches(event, filter)), [events, filter]);
  return <>
    <div className="filter-row" aria-label="Фильтры событий">{filters.map((item) => <button className={`filter-chip ${filter === item.id ? "active" : ""}`} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)} key={item.id}>{item.label}</button>)}</div>
    <div className="event-grid">{visible.map((event) => <EventCard event={event} key={event.slug} />)}</div>
    {visible.length === 0 ? <p className="empty-state">В этой категории пока нет событий.</p> : null}
  </>;
}
