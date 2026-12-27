import AiBotsContent from "./Content";
import { createPageMetadata } from "@/seo";
import ServiceStructuredData from "@/components/ServiceStructuredData";

export const metadata = createPageMetadata({
  title: "Разработка ИИ-чат-ботов для бизнеса под ключ",
  description:
    "Разработка ИИ-чат-ботов для бизнеса под ключ: сайт и мессенджеры, консультации 24/7, квалификация обращений, запись, поддержка и интеграция с CRM.",
  path: "/services/ai-bots",
});

export default function AiBotsPage() {
  return (
    <>
      <ServiceStructuredData name="Разработка ИИ-чат-ботов для бизнеса под ключ" path="/services/ai-bots" />
      <AiBotsContent />
    </>
  );
}
