// src/app/services/digital-asset/page.tsx
import DigitalAssetContent from "./Content"; // Импортируем наш новый файл
import { createPageMetadata } from "@/seo";

export const metadata = createPageMetadata({
  title: "Создание корпоративной базы знаний на заказ",
  description:
    "Заказать корпоративную базу знаний для бизнеса: структурируем документы, управляем версиями и доступом, подключаем точный ИИ-поиск со ссылками на источники.",
  path: "/services/digital-asset",
});

export default function DigitalAssetPage() {
  return <DigitalAssetContent />;
}
