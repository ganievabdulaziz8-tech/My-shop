import {
  Gauge,
  Code2,
  Target,
  ShieldCheck,
  BadgeCheck,
  ReceiptText,
} from 'lucide-react'
import { LEGAL } from '@/lib/contacts'

const MISSION = [
  {
    icon: Gauge,
    title: 'Скорость без потери качества',
    text: 'Запускаем проекты быстро и аккуратно — каждый этап под контролем.',
  },
  {
    icon: Code2,
    title: 'Чистый код, без конструкторов',
    text: 'Не используем тяжёлые сторонние конструкторы. Только быстрый, надёжный код.',
  },
  {
    icon: Target,
    title: 'Работа на результат',
    text: 'Делаем не «красивый сайт», а инструмент, который приносит заявки и продажи.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            О нас
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-balance text-foreground md:text-4xl">
            Премиальная студия, работающая на ваш рост
          </h2>
          <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
            AXMADALIEV DIGITAL SOLUTIONS — это инженерный подход к веб-разработке.
            Мы создаём премиальные решения под ключ, делая ставку на качество,
            скорость и измеримый результат для бизнеса в Ташкенте.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {MISSION.map((m) => (
            <div
              key={m.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-gold/40"
            >
              <span className="flex size-11 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                <m.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                {m.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {m.text}
              </p>
            </div>
          ))}
        </div>

        {/* Legal guarantee — official certificate */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-gold/30 bg-card">
          <div className="flex items-center gap-3 border-b border-gold/20 bg-gold/5 px-6 py-4 md:px-8">
            <ShieldCheck className="size-5 text-gold" aria-hidden="true" />
            <h3 className="font-heading text-lg font-bold text-foreground">
              Юридическая гарантия
            </h3>
          </div>

          <div className="grid gap-8 p-6 md:grid-cols-[1.2fr_1fr] md:p-8">
            <div>
              <p className="leading-relaxed text-pretty text-foreground/90">
                Мы — официально зарегистрированный субъект. Работаем строго по
                договору, с прозрачными условиями и фиксированной стоимостью.
                Каждый платёж сопровождается официальным чеком через систему{' '}
                <span className="font-semibold text-gold">Soliq</span>.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <BadgeCheck
                    className="mt-0.5 size-5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-foreground/90">
                    Официальный статус самозанятого —{' '}
                    <span className="font-semibold">{LEGAL.fullName}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ReceiptText
                    className="mt-0.5 size-5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-foreground/90">
                    Официальные чеки через систему Soliq на каждый платёж
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 size-5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-foreground/90">
                    Договор перед стартом работ — никаких скрытых платежей
                  </span>
                </li>
              </ul>
            </div>

            {/* Certificate visual */}
            <div className="relative overflow-hidden rounded-xl border border-gold/30 bg-background p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gold/10 blur-[70px]"
              />
              <div className="relative flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Soliq · O&apos;zbekiston
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                  <ShieldCheck className="size-4.5" aria-hidden="true" />
                </span>
              </div>

              <p className="relative mt-5 text-xs uppercase tracking-wider text-muted-foreground">
                Справка о статусе самозанятого
              </p>
              <p className="relative mt-1 font-heading text-2xl font-bold tracking-wide text-foreground">
                {LEGAL.certificateNo}
              </p>

              <dl className="relative mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 border-t border-border/60 pt-2.5">
                  <dt className="text-muted-foreground">Владелец</dt>
                  <dd className="text-right font-medium text-foreground">
                    {LEGAL.fullName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border/60 pt-2.5">
                  <dt className="text-muted-foreground">Дата</dt>
                  <dd className="font-medium text-foreground">
                    {LEGAL.registeredDate}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border/60 pt-2.5">
                  <dt className="text-muted-foreground">Орган</dt>
                  <dd className="max-w-[60%] text-right font-medium text-foreground">
                    {LEGAL.authority}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
