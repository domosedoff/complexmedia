import AiAgentsContent from "./Content";
import { createPageMetadata } from "@/seo";
import ServiceStructuredData from "@/components/ServiceStructuredData";

export const metadata = createPageMetadata({
  title: "Разработка ИИ-агентов для бизнеса на заказ",
  description:
    "Заказать ИИ-агента для бизнеса: проектируем и внедряем ИИ-агентов и личных помощников руководителя для почты, документов, CRM, задач и аналитики.",
  path: "/services/ai-agents",
});

export default function AiAgentsPage() {
  return (
    <>
      <ServiceStructuredData name="Разработка ИИ-агентов для бизнеса на заказ" path="/services/ai-agents" />
      <AiAgentsContent />
    </>
  );
}
