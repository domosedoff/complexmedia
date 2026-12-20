import Image from "next/image";
import Link from "next/link";
import { harnessTechCardPath } from "@/articleAssets";
import ScreenshotZoom from "@/components/ScreenshotZoom";
import PageWrapper from "@/components/PageWrapper";
import type { getIndustryCase } from "@/industryCases";

export default function IndustryCasePage({
  item,
}: {
  item: NonNullable<ReturnType<typeof getIndustryCase>>;
}) {
  const isTimberTrade = item.slug === "timber-trade";
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: "https://complexmedia.ru/" },
      { "@type": "ListItem", position: 2, name: "Кейсы", item: "https://complexmedia.ru/cases" },
      { "@type": "ListItem", position: 3, name: item.title, item: `https://complexmedia.ru/cases/${item.slug}` },
    ],
  };

  return (
    <PageWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <div className="mx-auto mt-12 max-w-5xl space-y-8 rounded-3xl bg-primary-dark/95 p-5 md:space-y-10 md:p-9">
        <div>
          <Link href="/cases" className="text-sm text-text-muted underline underline-offset-4 hover:text-text-light">Все кейсы</Link>
          <h1 className="mt-5 text-3xl font-bold leading-tight text-text-light md:text-4xl lg:text-5xl">{isTimberTrade ? "ИИ-Автоматизация продаж" : item.slug === "trailer-manufacturing" ? item.industry : item.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">{item.summary}</p>
          {item.status === "Иллюстративный сценарий" && (
            <p className="mt-3 text-sm text-text-muted">Пример процесса, не отчёт о внедрении.</p>
          )}
        </div>
        <section aria-labelledby="case-screens">
          <h2 id="case-screens" className="mb-4 text-2xl font-bold text-text-light">{isTimberTrade ? "Как это выглядит в нашей Harness платформе." : item.slug === "trailer-manufacturing" ? "Как это выглядит на нашей платформе" : "Как это выглядит в Harness"}</h2>
          <div className={item.screens.length > 1 ? "grid gap-5 md:grid-cols-2" : "grid gap-5"}>
            {item.screens.map((screen) => {
              const portrait = "portrait" in screen;
              return (
                <figure key={screen.src} className="overflow-hidden rounded-xl border border-white/10 bg-secondary-dark/70">
                  <ScreenshotZoom src={screen.src} alt={screen.alt} className={portrait ? "relative mx-auto block h-[26rem] max-w-64 bg-[#ecf1f6]" : "relative block aspect-[16/8] bg-[#ecf1f6]"}>
                    <Image src={screen.src} alt={screen.alt} fill unoptimized sizes={portrait ? "256px" : "(min-width: 768px) 72vw, 94vw"} className="object-contain" />
                  </ScreenshotZoom>
                  <figcaption className="p-4 text-sm leading-relaxed text-text-muted">{screen.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-text-light">Бизнес-задача</h2>
          <p className="leading-relaxed text-text-muted">{item.problem}</p>
        </section>
        <section>
          <h2 className="mb-5 text-2xl font-bold text-text-light">Как устроен процесс</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {item.steps.map(([title, detail], index) => (
              <li key={title} className="rounded-xl border border-white/10 bg-secondary-dark/70 p-5">
                <p aria-hidden="true" className="mb-2 font-semibold text-[--color-accent-red]">0{index + 1}</p>
                <h3 className="mb-2 font-bold text-text-light">{title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{detail}</p>
              </li>
            ))}
          </ol>
        </section>
        {item.slug === "trailer-manufacturing" && (
          <section aria-labelledby="manufacturing-orders">
            <h2 id="manufacturing-orders" className="mb-3 text-2xl font-bold text-text-light">Планирование производства и контроль заказов</h2>
            <p className="leading-relaxed text-text-muted">Если вам нужна система управления производством для сборки под заказ, начните с одного повторяемого маршрута. На каждый заказ технолог задаёт состав изделия и последовательность операций, а планировщик назначает сроки по участкам. Если материалы к операции не обеспечены или прогноз завершения выходит за срок, руководитель видит, какой этап проверить. Фактический выпуск сверяют с планом по проведённым производственным отчётам.</p>
            <Link href="/contact" className="mt-4 inline-block font-semibold text-text-light underline underline-offset-4">Обсудить автоматизацию производственного процесса</Link>
          </section>
        )}
        {item.slug === "trailer-manufacturing" && (
          <section aria-labelledby="manufacturing-before-ai">
            <h2 id="manufacturing-before-ai" className="mb-3 text-2xl font-bold text-text-light">Сначала автоматизация производства, потом ИИ</h2>
            <div className="space-y-3 leading-relaxed text-text-muted">
              <p>Многим предприятиям на первом этапе нужен не ИИ-агент, а управляемое производство. Начните с утверждённых техкарт и регламентов: определите последовательность операций, ответственных по участкам и правила учёта материалов. Затем перенесите планирование и учёт выпуска в систему. Для этого ИИ не нужен.</p>
              <p>Если оцифровать противоречивые инструкции и неясные правила, получится автоматизированный хаос: ошибки будут повторяться быстрее. Когда процессы уже выстроены, ИИ полезно подключать к конкретным задачам: найти действующую техкарту, объяснить отклонение по данным и помочь руководителю подготовить решение.</p>
            </div>
          </section>
        )}
        <section>
          <h2 className="mb-3 text-2xl font-bold text-text-light">Что делает ИИ-агент</h2>
          <p className="leading-relaxed text-text-muted">{item.agent}</p>
          {item.slug === "trailer-manufacturing" && (
            <p className="mt-3">
              <Link href={harnessTechCardPath} className="font-semibold text-text-light underline underline-offset-4">
                Разбор: как ИИ-агент отвечает по техкарте ТР-20
              </Link>
            </p>
          )}
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-text-light">{"faq" in item || item.slug === "trailer-manufacturing" ? "Какие показатели отслеживать" : "Что измерять на пилоте"}</h2>
          <ul className="list-disc space-y-2 pl-6 text-text-muted">
            {item.metrics.map((metric) => <li key={metric}>{metric}</li>)}
          </ul>
          {!("faq" in item) && <p className="mt-3 text-sm text-text-muted">Это критерии проверки, а не измеренные результаты.</p>}
        </section>
        {"faq" in item && (
          <section aria-labelledby="industry-case-faq">
            <h2 id="industry-case-faq" className="mb-4 text-2xl font-bold text-text-light">Вопросы об автоматизации торговли</h2>
            <dl className="divide-y divide-white/10 rounded-xl border border-white/10 bg-secondary-dark/60 px-5">
              {item.faq.map(([question, answer]) => (
                <div key={question} className="py-4">
                  <dt className="font-semibold text-text-light">{question}</dt>
                  <dd className="mt-2 leading-relaxed text-text-muted">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <section aria-labelledby="case-contact" className="rounded-2xl border border-white/15 bg-secondary-dark/70 p-6 md:p-8">
          <h2 id="case-contact" className="text-2xl font-bold text-text-light">С чего начать автоматизацию в вашей компании?</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-text-muted">Расскажите, какой процесс хотите упростить. Вместе определим, что стоит автоматизировать в первую очередь.</p>
          <Link href="/contact" data-analytics-goal="case_contact_click" className="mt-5 inline-flex rounded-lg border border-white/25 bg-white/10 px-5 py-3 font-semibold text-text-light transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Обсудить внедрение автоматизации
          </Link>
        </section>
        <div className="flex flex-wrap gap-5 border-t border-white/10 pt-6">
          <Link href="/services/ai-platform" className="font-semibold text-text-light underline underline-offset-4">Платформа Harness</Link>
          <Link href={item.related.href} className="font-semibold text-text-light underline underline-offset-4">{item.related.title}</Link>
          {item.slug === "timber-trade" && <Link href="/articles/ai-for-sales" className="font-semibold text-text-light underline underline-offset-4 hover:text-[--color-accent-red]">Руководство по автоматизации отдела продаж</Link>}
          {item.slug === "trailer-manufacturing" && <Link href="/articles/corporate-knowledge-base" className="font-semibold text-text-light underline underline-offset-4 hover:text-[--color-accent-red]">Как подготовить техкарты и документы для ИИ-поиска</Link>}
          {item.slug === "beauty-appointment-scheduling" && <Link href="/cases/cosmetology-clinic" className="font-semibold text-text-light underline underline-offset-4 hover:text-[--color-accent-red]">Как цифровой администратор помогает клинике</Link>}
        </div>
      </div>
    </PageWrapper>
  );
}
