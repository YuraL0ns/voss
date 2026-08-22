"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowIcon, MenuIcon } from "./icons";

const links = [
  { href: "/events", label: "События" },
  { href: "/posts", label: "Публикации" },
  { href: "/ambassadors", label: "Амбассадоры" },
  { href: "/team", label: "Команда" },
  { href: "/volunteer", label: "Волонтёры" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header page-gutter">
      <Link className="brand" href="/" aria-label="ВоСС — на главную">
        <span className="brand-mark">
          <Image
            src="/media/brand/voss-mark.svg"
            alt=""
            width={44}
            height={44}
            priority
          />
        </span>
        <span>
          <strong>ВоСС</strong>
          <small>
            Спортивные события
            <br />
            Вологодской области
          </small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Основная навигация">
        {links.map((link) => (
          <Link
            className={pathname.startsWith(link.href) ? "active" : ""}
            href={link.href}
            key={link.href}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/events">
        Найти старт <ArrowIcon />
      </Link>
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">
          {open ? "Закрыть меню" : "Открыть меню"}
        </span>
        <MenuIcon open={open} />
      </button>
      <div
        aria-hidden={!open}
        className={`mobile-menu ${open ? "open" : ""}`}
        id="mobile-menu"
      >
        <nav aria-label="Мобильная навигация">
          {links.map((link, index) => (
            <Link
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              <span>0{index + 1}</span>
              {link.label}
              <ArrowIcon />
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-footer">
          <span>Вологда · Россия</span>
          <a href="https://vk.com/" target="_blank" rel="noreferrer">
            VK
          </a>
        </div>
      </div>
    </header>
  );
}
