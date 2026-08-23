"use client";

import { useEffect, useMemo, useState } from "react";

function parseGpx(source) {
  const document = new DOMParser().parseFromString(source, "application/xml");
  if (document.querySelector("parsererror")) throw new Error("Некорректный GPX-файл");

  return [...document.querySelectorAll("trkpt, rtept")].map((point) => ({
    lat: Number(point.getAttribute("lat")),
    lon: Number(point.getAttribute("lon")),
  })).filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lon));
}

function routeLength(points) {
  const radius = 6371;
  return points.slice(1).reduce((total, point, index) => {
    const previous = points[index];
    const lat = (point.lat - previous.lat) * Math.PI / 180;
    const lon = (point.lon - previous.lon) * Math.PI / 180;
    const a = Math.sin(lat / 2) ** 2 + Math.cos(previous.lat * Math.PI / 180) * Math.cos(point.lat * Math.PI / 180) * Math.sin(lon / 2) ** 2;
    return total + radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }, 0);
}

export function RouteMap({ gpxUrl }) {
  const [points, setPoints] = useState([]);
  const [state, setState] = useState(gpxUrl ? "loading" : "empty");

  useEffect(() => {
    if (!gpxUrl) return;
    const controller = new AbortController();

    fetch(gpxUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("GPX-файл не найден");
        return response.text();
      })
      .then((source) => {
        const parsed = parseGpx(source);
        if (parsed.length < 2) throw new Error("В GPX-файле недостаточно точек");
        setPoints(parsed);
        setState("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setState("error");
      });

    return () => controller.abort();
  }, [gpxUrl]);

  const route = useMemo(() => {
    if (points.length < 2) return null;
    const lats = points.map(({ lat }) => lat);
    const lons = points.map(({ lon }) => lon);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLon = Math.min(...lons);
    const maxLon = Math.max(...lons);
    const latRange = maxLat - minLat || 1;
    const lonRange = maxLon - minLon || 1;
    const coordinates = points.map(({ lat, lon }) => `${8 + ((lon - minLon) / lonRange) * 84},${92 - ((lat - minLat) / latRange) * 84}`).join(" ");
    return { coordinates, length: routeLength(points) };
  }, [points]);

  return (
    <div className="route-map" aria-live="polite">
      {state === "ready" && route ? <>
        <svg viewBox="0 0 100 100" role="img" aria-label="Схема маршрута из GPX-файла">
          <polyline points={route.coordinates} />
          <circle cx={route.coordinates.split(" ")[0].split(",")[0]} cy={route.coordinates.split(" ")[0].split(",")[1]} r="2.2" />
        </svg>
        <div className="route-map-meta"><span>GPX-маршрут</span><strong>{route.length.toLocaleString("ru-RU", { maximumFractionDigits: 1 })} км</strong></div>
      </> : <div className="route-map-empty">
        <span>{state === "loading" ? "Читаем GPX" : state === "error" ? "Маршрут временно недоступен" : "Маршрут готовится"}</span>
        <strong>{state === "loading" ? "Строим схему маршрута…" : "GPX-файл появится после публикации организатором"}</strong>
      </div>}
    </div>
  );
}
