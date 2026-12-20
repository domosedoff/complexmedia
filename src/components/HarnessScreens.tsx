import Link from "next/link";
import HarnessCaseCard from "@/components/HarnessCaseCard";

const screens = [
  {
    src: "/images/harness/timber-crm.webp",
    caseHref: "/cases/timber-trade",
    title: "CRM: от обращения до сделки",
    alt: "Воронка Harness: новая сделка, квалификация, предложение и закрытие",
    description: "На доске видны стадии сделки. Команда может открыть карточку и понять, где обращение ждёт следующего шага.",
  },
  {
    src: "/images/harness/timber-erp.webp",
    caseHref: "/cases/timber-trade",
    title: "ERP: товары, остатки и резервы",
    alt: "Складской экран Harness: фильтры по складу и товару, колонки Остаток, Резерв и Доступно",
    description: "На складе физический остаток и резерв учитываются отдельно. Менеджер видит, какой объём доступен для продажи.",
  },
  {
    src: "/images/harness/production-overview.webp",
    caseHref: "/cases/trailer-manufacturing",
    title: "Производство: сводка завода",
    alt: "Сводка завода полуприцепов в Harness: проекты, база знаний и поручения ИИ",
    description: "Сводка завода: подготовка производственных партий, документы базы знаний и поручения ИИ.",
  },
] as const;

export function HarnessScreens() {
  return (
    <section aria-labelledby="harness-screens">
      <h2 id="harness-screens" className="text-3xl font-bold md:text-4xl">
        Отраслевые кейсы
      </h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-text-muted">
        Примеры применения Harness в разных направлениях бизнеса: от продаж и учёта запасов до управления производством.
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {screens.map(({ src, title, alt, description, caseHref }) => (
          <HarnessCaseCard key={src} href={caseHref} src={src} alt={alt} title={title} description={description} />
        ))}
      </div>
      <Link href="/cases" className="mt-6 inline-block font-semibold underline underline-offset-4 hover:text-[--color-accent-red]">
        Смотреть отраслевые кейсы
      </Link>
    </section>
  );
}
