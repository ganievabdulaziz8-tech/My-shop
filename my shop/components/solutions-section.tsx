'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

type Plan = {
  id: string
  tab: string
  audience: string
  tier: string
  priceUsd: string
  priceUzs: string
  popular?: boolean
  features: string[]
  value: string
}

const PLANS: Plan[] = [
  {
    id: 'services',
    tab: 'Сфера услуг',
    audience: 'Автосервисы · детейлинг · учебные центры · клиники',
    tier: 'ESSENTIALS',
    priceUsd: '$400',
    priceUzs: '~5 200 000 сум',
    features: [
      'Премиум Landing Page',
      'Интерактивный прайс-лист',
      'Галерея работ «до / после»',
      'Форма онлайн-записи',
      'Базовая SEO-оптимизация',
      'Привязка к картам: Яндекс, Google, 2GIS',
    ],
    value:
      'Клиенты из Ташкента находят вас в поиске и записываются на услуги в 2 клика.',
  },
  {
    id: 'trade',
    tab: 'Торговля и производство',
    audience: 'Мебельные цеха · шоурумы одежды · стройматериалы',
    tier: 'PREMIUM',
    priceUsd: '$900',
    priceUzs: '~11 700 000 сум',
    popular: true,
    features: [
      'Многостраничный сайт-каталог',
      'Витрина товаров с категориями и фильтрами',
      'Полная интеграция с Telegram — заказы летят в бота владельца',
      'Мобильная оптимизация под Instagram / Telegram трафик',
    ],
    value:
      'Ваш инстаграм-каталог превращается в системный конвейер продаж. Заказы приходят сразу на телефон менеджерам.',
  },
  {
    id: 'horeca',
    tab: 'Крупные бренды и HoReCa',
    audience: 'Рестораны с доставкой · застройщики · зоны отдыха / дачи',
    tier: 'ULTIMATE',
    priceUsd: 'от $1500',
    priceUzs: '~19 500 000 сум',
    features: [
      'Полноценный интернет-магазин',
      'Платёжные системы: Click, Payme, Uzum',
      'Калькуляторы стоимости и онлайн-бронирование',
      'Синхронизация по API: 1С, CRM',
      '3 месяца полной технической поддержки',
    ],
    value:
      'Полная автоматизация бизнеса. Экономия на операторах и полный контроль остатков и броней.',
  },
]

export function SolutionsSection() {
  const [active, setActive] = useState(PLANS[0].id)
  const plan = PLANS.find((p) => p.id === active) ?? PLANS[0]

  return (
    <section id="solutions" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Отраслевые решения и прайс
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-balance text-foreground md:text-4xl">
            Решения под вашу отрасль
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed text-pretty">
            Выберите сферу вашего бизнеса — мы подберём оптимальный пакет с
            прозрачной стоимостью.
          </p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Отрасли бизнеса"
          className="mx-auto mt-12 flex max-w-3xl flex-col gap-2 rounded-xl border border-border bg-card/60 p-2 sm:flex-row"
        >
          {PLANS.map((p) => {
            const isActive = p.id === active
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(p.id)}
                className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gold text-gold-foreground shadow-[0_6px_20px_-6px_rgba(212,175,55,0.55)]'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {p.tab}
              </button>
            )
          })}
        </div>

        {/* Card */}
        <div
          key={plan.id}
          className="mx-auto mt-10 max-w-3xl animate-in fade-in slide-in-from-bottom-3 duration-500"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-royal/20 blur-[100px]"
            />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                {plan.popular && (
                  <span className="mb-3 inline-block rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-foreground">
                    Популярное
                  </span>
                )}
                <h3 className="font-heading text-2xl font-bold tracking-wide text-foreground">
                  {plan.tier}
                </h3>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  {plan.audience}
                </p>
              </div>
              <div className="text-left md:text-right">
                <div className="font-heading text-4xl font-bold text-gold">
                  {plan.priceUsd}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {plan.priceUzs}
                </div>
              </div>
            </div>

            <ul className="relative mt-8 grid gap-3 sm:grid-cols-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/90">
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            <div className="relative mt-8 rounded-xl border border-gold/20 bg-gold/5 p-5">
              <p className="text-sm font-medium leading-relaxed text-pretty text-foreground/90">
                <span className="font-semibold text-gold">Ценность: </span>
                {plan.value}
              </p>
            </div>

            <a
              href="#contact"
              className="relative mt-8 inline-flex w-full items-center justify-center rounded-md bg-gold px-7 py-3.5 font-semibold text-gold-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-8px_rgba(212,175,55,0.6)]"
            >
              Обсудить проект
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
