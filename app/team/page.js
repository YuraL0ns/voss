import { permanentRedirect } from "next/navigation";

export const metadata = {
  title: "Команда ВоСС",
  description:
    "Люди, которые создают спортивные события Вологодского Спортивного Союза.",
};

export default function TeamPage() {
  permanentRedirect("/about#team");
}
