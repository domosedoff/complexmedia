export type ArticleImage = { src: string; alt: string; width: number; height: number };

export const articlesUpdated = "2026-12-20";
export const harnessTechCardPath = "/articles/harness-tech-card";

export const articleCovers = {
  "ai-implementation-business": {
    "src": "/images/articles/ai-implementation-business.webp",
    "alt": "Схема внедрения ИИ: выбор задачи, пилот и оценка результата",
    "width": 1200,
    "height": 630
  },
  "ai-for-sales": {
    "src": "/images/articles/ai-for-sales.webp",
    "alt": "Схема работы с продажами: лид, CRM и сделка",
    "width": 1200,
    "height": 630
  },
  "corporate-knowledge-base": {
    "src": "/images/articles/corporate-knowledge-base.webp",
    "alt": "Схема базы знаний: документ, актуальная версия и ответ",
    "width": 1200,
    "height": 630
  },
  "ai-agent-vs-chatbot": {
    "src": "/images/articles/ai-agent-vs-chatbot.webp",
    "alt": "Схема выбора решения: вопрос, сценарий и действие",
    "width": 1200,
    "height": 630
  },
  "harness-tech-card": {
    "src": "/images/articles/harness-tech-card.webp",
    "alt": "Пример расчёта по техкарте: четыре полуприцепа по три модуля, всего двенадцать",
    "width": 1200,
    "height": 630
  }
} satisfies Record<string, ArticleImage>;
