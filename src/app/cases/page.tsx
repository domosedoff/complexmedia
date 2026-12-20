import Link from "next/link";
import HarnessCaseCard from "@/components/HarnessCaseCard";
import PageWrapper from "@/components/PageWrapper";
import { businessCases } from "@/businessCases";
import { industryCases } from "@/industryCases";
import { createPageMetadata } from "@/seo";

export const metadata = createPageMetadata({
  title: "Кейсы автоматизации с ИИ: производство, торговля, медицина и бьюти",
  description: "Практические примеры Harness: CRM и ERP для пиломатериалов, планирование производства полуприцепов, запись и расписание специалистов.",
  path: "/cases",
});

export default function CasesPage() {
  return (
    <PageWrapper title="Кейсы автоматизации с ИИ">
      <p className="mx-auto mb-10 max-w-3xl text-center text-lg leading-relaxed text-text-muted">
        Как <Link href="/services/ai-platform" className="font-semibold text-text-light underline underline-offset-4">платформа Harness</Link> связывает корпоративную базу знаний с рабочими процессами. У каждого примера есть задача, схема работы и критерии проверки пилота. Иллюстративные сценарии отмечены отдельно.
      </p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {industryCases.map((item) => (
          <HarnessCaseCard
            key={item.slug}
            href={`/cases/${item.slug}`}
            src={("cover" in item ? item.cover : item.screens[0]).src}
            alt={("cover" in item ? item.cover : item.screens[0]).alt}
            label={`${item.industry} · ${item.status}`}
            title={item.title}
            description={item.summary}
            heading="h2"
          />
        ))}
      </div>
      <section className="mt-12">
        <h2 className="mb-5 text-2xl font-bold text-text-light">Другие примеры автоматизации</h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {businessCases.map((item) => (
            <li key={item.slug}>
              <Link href={`/cases/${item.slug}`} className="block rounded-lg border border-white/10 bg-secondary-dark/70 p-4 text-text-light hover:text-[--color-accent-red]">{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </PageWrapper>
  );
}
