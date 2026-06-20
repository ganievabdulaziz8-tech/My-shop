import { ConsultTrigger } from './consult-trigger'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* subtle royal-blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-royal/25 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[360px] w-[360px] rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Премиальная веб-разработка · Ташкент
          </span>

          <h1 className="mt-8 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-balance text-foreground md:text-5xl">
            Мы не просто строим сайты.{' '}
            <span className="text-gold">Мы инженеры роста.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            Премиальные веб-решения под ключ в Ташкенте. Прозрачные договоры,
            официальная регистрация, гарантированный результат.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#quiz"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-7 py-3.5 font-semibold text-gold-foreground shadow-[0_8px_30px_-8px_rgba(212,175,55,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-8px_rgba(212,175,55,0.65)] sm:w-auto"
            >
              Рассчитать проект
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <ConsultTrigger
              prefill={{ source: 'Кнопка в Hero' }}
              className="inline-flex w-full items-center justify-center rounded-md border border-border px-7 py-3.5 font-semibold text-foreground transition-all duration-300 hover:border-gold/60 hover:text-gold sm:w-auto"
            >
              Заказать консультацию
            </ConsultTrigger>
          </div>

          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-border/60 pt-10">
            {[
              { value: 'Под ключ', label: 'Полный цикл разработки' },
              { value: 'По договору', label: 'Официально и прозрачно' },
              { value: 'Soliq', label: 'Официальные чеки' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="font-heading text-lg font-bold text-gold md:text-2xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground md:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
