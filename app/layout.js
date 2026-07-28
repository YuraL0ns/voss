import { Manrope, Russo_One } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const russo = Russo_One({
  variable: "--font-display",
  subsets: ["cyrillic", "latin"],
  weight: "400",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://voss35.ru"),
  title: {
    default: "ВоСС — спортивные события Вологодской области",
    template: "%s — ВоСС",
  },
  description:
    "Сообщество спортивных событий Вологодской области. Забеги, трейлы и движение, которое объединяет.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${russo.variable}`}>
      <body>
        <a className="skip-link" href="#content">К содержанию</a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
