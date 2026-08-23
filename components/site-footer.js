import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <div className="footer-brand">
        <Image
          src="/media/brand/voss-logo.svg"
          alt="ВоСС"
          width={170}
          height={70}
        />
        <p>Сообщество спортивных событий Вологодской области.</p>
      </div>
      <div className="footer-nav">
        <div>
          <span>Сайт</span>
          <Link href="/events">События</Link>
          <Link href="/about">О нас</Link>
          <Link href="/posts">Публикации</Link>
          <Link href="/merch">Магазин</Link>
        </div>
        <div>
          <span>Сообщество</span>
          <Link href="/ambassadors">Амбассадоры</Link>
          <Link href="/volunteer">Волонтёры</Link>
          <Link href="/partners">Партнёрам</Link>
        </div>
        <div>
          <span>Мы на связи</span>
          <a href="https://vk.com/voss35" target="_blank" rel="noreferrer">
            ВКонтакте <ArrowIcon />
          </a>
          <a href="https://t.me/voss35" target="_blank" rel="noreferrer">
            Telegram <ArrowIcon />
          </a>
          <a href="https://max.ru/voss35" target="_blank" rel="noreferrer">
            Макс <ArrowIcon />
          </a>
        </div>
        <div>
          <span>Документы</span>
          <Link href="/rules">Правила сайта</Link>
          <Link href="/privacy">Персональные данные</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} АНО «ВоСС»</span>

        <a
          href="https://novacraft-studio.ru/"
          target="_blank"
          rel="noopener noreferrer"
        >
          © 2026 | NovaCraft Studio
        </a>
      </div>
    </footer>
  );
}
