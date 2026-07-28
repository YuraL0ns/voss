export const events = [
  {
    slug: "letotrail-2026",
    title: "ЛетоТрейл",
    date: "11 июля 2026",
    day: "11",
    month: "июл",
    place: "Вологодская область, Центр YES",
    format: "Семейный трейл",
    distances: ["500 м", "1 км", "6 км", "19 км", "30 км", "50 км"],
    status: "open",
    statusLabel: "Регистрация открыта",
    image: "/media/events/letotrail.jpg",
    accent: "red",
  },
  {
    slug: "nebo-slavyan-2026",
    title: "Небо Славян",
    date: "8 августа 2026",
    day: "08",
    month: "авг",
    place: "Кирилловский округ",
    format: "Исторический трейл",
    distances: ["500 м", "1 км", "5 км", "15 км", "25 км", "50 км"],
    status: "open",
    statusLabel: "Регистрация открыта",
    image: "/media/events/nebo-slavyan.jpg",
    accent: "blue",
  },
  {
    slug: "zavidovo-trail-2026",
    title: "Завидово Трейл",
    date: "3–4 октября 2026",
    day: "03",
    month: "окт",
    place: "Тверская область, Завидово",
    format: "Трейловый фестиваль",
    distances: ["500 м", "1 км", "5 км", "10 км", "20 км", "50 км"],
    status: "open",
    statusLabel: "Регистрация открыта",
    image: "/media/events/zavidovo.jpg",
    accent: "navy",
  },
  {
    slug: "begushaya-vologda-2026",
    title: "Бегущая Вологда",
    date: "5–6 декабря 2026",
    day: "05",
    month: "дек",
    place: "Вологда",
    format: "Городской полумарафон",
    distances: ["600 м", "3 км", "10 км", "21,1 км"],
    status: "soon",
    statusLabel: "Скоро открытие",
    image: "/media/events/begushaya-vologda.jpg",
    accent: "cream",
  },
  {
    slug: "snega-kirillova-2026",
    title: "Снега Кириллова",
    date: "28 февраля 2026",
    day: "28",
    month: "фев",
    place: "Кирилловский округ",
    format: "Зимний трейл",
    distances: ["5 км", "15 км", "30 км"],
    status: "closed",
    statusLabel: "Событие прошло",
    image: "/media/events/north.webp",
    accent: "blue",
  },
];

export const ambassadors = [
  { name: "Екатерина Басалаева", role: "Бег · триатлон", note: "Спортсменка с опытом в беге и триатлоне, участница сборной Вологодской области.", image: "/media/people/ambassador-01.jpg" },
  { name: "Дарья Блидарь", role: "Пейсмейкер", note: "Более десяти лет в беге. КМС по зимнему полиатлону и человек, который умеет держать темп.", image: "/media/people/ambassador-02.jpg" },
  { name: "Александр Громов", role: "Ультрамарафон", note: "Ультрамарафонец и пейсмейкер. Выбирает длинную дистанцию и помогает другим дойти до финиша.", image: "/media/people/ambassador-03.jpg" },
  { name: "Ирина Ермакова", role: "Лёгкая атлетика", note: "Чемпионка России по бегу среди ветеранов. Более пятнадцати лет в движении.", image: "/media/people/ambassador-04.jpg" },
  { name: "Ирина Ковалёва", role: "Бег · триатлон", note: "Прошла путь от первых 300 метров до марафона и триатлона. Организатор бегового сообщества.", image: "/media/people/ambassador-05.webp" },
  { name: "Таня Миловская", role: "Ультратрейл", note: "Победительница дистанции 100 км Chechnya Wild Trail и настоящий голос трейлового движения.", image: "/media/people/ambassador-06.webp" },
];

export const posts = [
  { slug: "kak-vybrat-pervuyu-distanciyu", category: "Гид участника", date: "18 июля", title: "Как выбрать первую дистанцию и не испугаться старта", image: "/media/events/nebo-slavyan.jpg" },
  { slug: "lyudi-kotorye-delayut-start", category: "Сообщество", date: "12 июля", title: "Люди, которые встречают тебя на каждом километре", image: "/media/events/hero.jpg" },
  { slug: "marshrut-russkogo-severa", category: "Маршруты", date: "04 июля", title: "Русский Север: место, где маршрут становится историей", image: "/media/events/north.webp" },
];

export function getEvent(slug) {
  return events.find((event) => event.slug === slug);
}

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}
