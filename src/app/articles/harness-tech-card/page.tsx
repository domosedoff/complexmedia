import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { ArticleCover } from "@/components/ArticleCover";
import { CommercialSeoLinks } from "@/components/CommercialSeoLinks";
import { articleCovers, harnessTechCardPath } from "@/articleAssets";
import { createPageMetadata } from "@/seo";

const title = "Как ИИ-агент отвечает по техкарте: пример Harness";
const description = "Разбор ответа ИИ-агента на производственный вопрос: как по техкарте ТР-20 посчитать осевые модули и не перепутать потребность с остатком в ERP.";
const date = "2026-12-20";
const image = articleCovers["harness-tech-card"];
const canonical = `https://complexmedia.ru${harnessTechCardPath}`;
const publisher = { "@type": "Organization", name: "Комплекс Медиа", url: "https://complexmedia.ru" };

export const metadata = createPageMetadata({
  title, description, path: harnessTechCardPath, type: "article", image,
});

export default function HarnessTechCardArticle() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        image: [`https://complexmedia.ru${image.src}`],
        datePublished: date,
        dateModified: date,
        inLanguage: "ru-RU",
        mainEntityOfPage: canonical,
        author: publisher,
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: "https://complexmedia.ru" },
          { "@type": "ListItem", position: 2, name: "Статьи", item: "https://complexmedia.ru/articles" },
          { "@type": "ListItem", position: 3, name: title, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <PageWrapper title={title}>
        <article className="mx-auto max-w-5xl space-y-8 rounded-3xl bg-primary-dark/95 p-4 text-lg leading-relaxed text-text-muted md:p-8">
          <nav aria-label="Навигация по разделу"><Link className="underline underline-offset-4" href="/articles">Все статьи</Link></nav>
          <header className="space-y-4">
            <p className="text-sm text-text-muted">Комплекс Медиа · <time dateTime={date}>20 декабря 2026</time></p>
            <p className="text-xl text-text-light">ИИ-агент Harness рассчитал потребность в осевых модулях для демонстрационной партии: 12 модулей на четыре полуприцепа ТР-20. Он сослался на техкарту и отдельно отметил, что наличие на складе не подтверждено.</p>
            <ArticleCover image={image} />
          </header>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-text-light">Вопрос от планировщика</h2>
            <blockquote className="border-l-2 border-[--color-accent-red] pl-4 text-text-light">Сколько осевых модулей нужно для партии 015 из четырёх полуприцепов ТР-20?</blockquote>
          </section>
          <section className="space-y-3" id="source">
            <h2 className="text-2xl font-bold text-text-light">Источник: техкарта ТР-20 v1.0</h2>
            <p>В демонстрационной базе знаний Harness использована техкарта «Техкарта ТР-20 v1.0 · комплектование». Ниже краткая выдержка из нормы комплектования, а не снимок складского учёта.</p>
            <dl className="grid gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 sm:grid-cols-2">
              <div><dt className="text-sm">Комплектующая</dt><dd className="font-semibold text-text-light">Осевой модуль</dd></div>
              <div><dt className="text-sm">Норма на один ТР-20</dt><dd className="font-semibold text-text-light">3 шт.</dd></div>
            </dl>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-text-light">Ответ агента и его границы</h2>
            <p><strong className="text-text-light">4 полуприцепа × 3 модуля = 12 осевых модулей.</strong> Это потребность партии по техкарте. Из неё нельзя узнать, сколько модулей свободно на складе и хватает ли их для выпуска.</p>
            <p>Наличие и резервы проверяют отдельно в ERP. В этом примере агент не подтверждал остатки, не резервировал материалы и не создавал закупку.</p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-text-light">Что проверить в своём процессе</h2>
            <ol className="list-decimal space-y-2 pl-6">
              <li>Ответ ссылается на нужный документ и его версию.</li>
              <li>Расчёт можно повторить по исходным данным.</li>
              <li>Агент называет данные, которых не хватает, вместо того чтобы выдавать предположение за факт.</li>
            </ol>
          </section>
          <CommercialSeoLinks
            title="Хотите проверить ИИ-агента на ваших техкартах?"
            text="Возьмём один типовой вопрос и обезличенный документ. Покажем, как Harness находит нужную версию техкарты, ссылается на источник и отмечает, каких данных не хватает."
            links={[
              { href: "/cases/trailer-manufacturing", label: "Автоматизация производства" },
              { href: "/services/ai-platform", label: "Платформа ИИ-агентов Harness" },
            ]}
            ctaLabel="Обсудить внедрение на производстве"
          />
        </article>
      </PageWrapper>
    </>
  );
}
