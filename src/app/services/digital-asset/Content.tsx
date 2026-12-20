// src/app/services/digital-asset/Content.tsx
"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import {
  BrainCircuit,
  ShieldCheck,
  Users,
  TrendingUp,
  Layers,
  Search,
} from "lucide-react";
import { ServiceNavigation } from "@/components/ServiceNavigation";
import { CommercialSeoLinks } from "@/components/CommercialSeoLinks";

export default function DigitalAssetContent() {
  const personalTelegramLink = "https://t.me/domosedoff";

  const technologies = [
    "Obsidian",
    "Markdown",
    "JSON",
    "RAG-Ready Architecture",
    "Knowledge Graph",
  ];

  return (
    <PageWrapper
      title="Создание корпоративной базы знаний на заказ"
      showCta={true}
      personalTelegramLink={personalTelegramLink}
      ctaText="Заказать корпоративную базу знаний"
    >
      <Suspense fallback={<div>Загрузка навигации...</div>}>
        <ServiceNavigation />
      </Suspense>

      <div className="space-y-12 md:space-y-20">
        {/* БЛОК 1: Введение */}
        <div className="bg-secondary-dark/70 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-lg">
          <p className="text-xl md:text-2xl text-text-light font-medium leading-relaxed mb-4">
            Превращаем разрозненные документы, чаты и знания в головах
            сотрудников в{" "}
            <span className="text-[--color-accent-red]">единую систему</span>.
          </p>
          <p className="text-xl md:text-2xl text-text-light font-medium leading-relaxed">
            В проект входит разбор источников, настройка структуры, назначение владельцев, управление версиями и проверка поиска на вопросах сотрудников. Начать можно с документов одного отдела, не перенося всё сразу.
          </p>
        </div>

        {/* БЛОК 2: Проблема и Решение */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-xl border border-red-900/30 bg-[#1a0505]/70 backdrop-blur-sm shadow-lg">
            <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span> Проблема: Хаос данных
            </h3>
            <p className="text-text-muted mb-4">
              Главный барьер для внедрения ИИ — некачественные данные. Если
              &quot;скормить&quot; нейросети старые регламенты и противоречивые
              переписки, вы получите{" "}
              <strong>непредсказуемого ассистента</strong>, который врет
              клиентам и сотрудникам.
            </p>
            <p className="text-sm text-red-300/80 italic">
              &quot;Мусор на входе — мусор на выходе.&quot;
            </p>
          </div>

          <div className="p-6 rounded-xl border border-green-900/30 bg-[#051a05]/70 backdrop-blur-sm shadow-lg">
            <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">✅</span> Решение: Цифровой Актив
            </h3>
            <p className="text-text-muted mb-4">
              Мы создаем <strong>&quot;Единый источник правды&quot;</strong> —
              верифицированную, структурированную базу знаний. Она принадлежит
              компании, не зависит от конкретных людей и служит идеальным
              фундаментом для обучения ИИ.
            </p>
          </div>
        </div>

        {/* БЛОК 3: Что вы получаете */}
        <div>
          <div className="flex justify-center mb-8">
            <div className="bg-secondary-dark/70 backdrop-blur-sm px-10 py-4 rounded-2xl border border-white/10 shadow-lg">
              <h2 className="text-3xl font-bold text-text-light text-center m-0">
                Ценность для бизнеса
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard
              icon={BrainCircuit}
              title="Фундамент для ИИ"
              desc="Структурированные данные (RAG), на которых нейросети работают точно и без галлюцинаций."
            />
            <BenefitCard
              icon={Users}
              title="Независимость от кадров"
              desc="Знания остаются в компании. Уход ключевого сотрудника больше не парализует работу отдела."
            />
            <BenefitCard
              icon={TrendingUp}
              title="Быстрый онбординг"
              desc="Новички обучаются по базе знаний за дни, а не месяцы, не отвлекая наставников от работы."
            />
            <BenefitCard
              icon={Layers}
              title="Масштабирование"
              desc="Описанные стандарты позволяют легко открывать филиалы или упаковать бизнес во франшизу."
            />
            <BenefitCard
              icon={Search}
              title="Прозрачность"
              desc="В процессе аудита мы выявляем «узкие горлышки», дублирование функций и хаос в процессах."
            />
            <BenefitCard
              icon={ShieldCheck}
              title="Безопасность"
              desc="Локальное хранение данных (Obsidian/Markdown). Полный контроль, никаких утечек через облака."
            />
          </div>
        </div>

        {/* БЛОК 4: Стратегия */}
        <div className="bg-secondary-dark/70 backdrop-blur-sm p-8 rounded-2xl border border-white/5 shadow-lg">
          <h2 className="text-3xl font-bold text-text-light mb-8">
            Архитектура системы
          </h2>
          <div className="space-y-6">
            <StrategyItem
              step="01"
              title="Ядро (Смыслы)"
              desc="Фиксируем миссию, Tone of Voice и бизнес-цели. ИИ должен понимать не только факты, но и контекст вашего бизнеса."
            />
            <StrategyItem
              step="02"
              title="Структура (Скелет)"
              desc="Описываем сущности бизнеса (Склады, Услуги, Роли) и жесткие связи между ними. Создаем 'Граф Знаний'."
            />
            <StrategyItem
              step="03"
              title="Регламенты (Процессы)"
              desc="Создаем четкие инструкции, связывающие людей и процессы. Убираем противоречия."
            />
            <StrategyItem
              step="04"
              title="Слой доступа (Интерфейс)"
              desc="Размечаем данные мета-тегами так, чтобы их мгновенно находили и люди (через поиск), и алгоритмы ИИ."
            />
          </div>
        </div>

        {/* БЛОК 5: Результат и Стек */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-secondary-dark/70 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-lg">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-text-light mb-4">
              Итоговый продукт
            </h3>
            <p className="text-text-muted text-lg">
              Вы получаете автономный цифровой актив: реестр сущностей, книгу
              процессов, набор Q&A для обучения нейросетей и визуальную карту
              вашего бизнеса. Это актив, который работает на капитализацию вашей
              компании.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-text-light mb-4">
              Технологический стек
            </h3>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="bg-primary-dark text-text-muted text-xs font-medium px-3 py-1.5 rounded border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/articles/corporate-knowledge-base"
            className="inline-flex items-center font-semibold text-text-light transition-colors hover:text-[--color-accent-red]"
          >
            Как подготовить документы и подключить ИИ-поиск →
          </Link>
        </div>

        <CommercialSeoLinks
          title="Заказать корпоративную базу знаний"
          text="Начнём с документов одного процесса или подразделения: наведём порядок в источниках, настроим права и проверим ИИ-поиск на контрольных вопросах. При необходимости свяжем базу знаний с цифровыми сотрудниками и продажами."
          links={[
            { href: "/services/ai-platform", label: "ИИ Harness для бизнеса" },
            { href: "/services/ai-agents", label: "Заказать ИИ-агента" },
            {
              href: "/articles/corporate-knowledge-base",
              label: "Как подготовить базу знаний",
            },
            {
              href: "/cases/metal-production",
              label: "Демонстрация для производства",
            },
          ]}
          ctaLabel="Обсудить базу знаний"
        />
      </div>
    </PageWrapper>
  );
}

// Вспомогательные компоненты
function BenefitCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-secondary-dark/70 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-[--color-accent-red]/50 transition-colors group shadow-lg">
      <div className="mb-4 text-[--color-accent-red] group-hover:scale-110 transition-transform duration-300">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <h4 className="text-lg font-semibold text-text-light mb-2">{title}</h4>
      <p className="text-sm text-text-muted leading-relaxed">{desc}</p>
    </div>
  );
}

function StrategyItem({
  step,
  title,
  desc,
}: {
  step: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:items-start">
      <div className="text-3xl font-bold text-[--color-accent-red]/20 md:w-16 flex-shrink-0">
        {step}
      </div>
      <div>
        <h4 className="text-xl font-semibold text-text-light mb-1">{title}</h4>
        <p className="text-text-muted">{desc}</p>
      </div>
    </div>
  );
}
