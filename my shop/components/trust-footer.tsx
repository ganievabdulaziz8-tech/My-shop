import { ShieldCheck, FileCheck2, ReceiptText, Phone, Send } from 'lucide-react'
import { CONTACTS, LEGAL } from '@/lib/contacts'

const POINTS = [
  {
    icon: ShieldCheck,
    title: 'Официальный субъект',
    text: 'Работаем как самозанятый: Ahmadaliyev Ahmadali Bahrom o\u2019g\u2019li.',
  },
  {
    icon: FileCheck2,
    title: 'Строго по договору',
    text: 'Прозрачные условия и фиксированная стоимость. Никаких скрытых платежей.',
  },
  {
    icon: ReceiptText,
    title: 'Чеки через Soliq',
    text: 'Выдаём официальные чеки. Справка № 0013734857.',
  },
]

export function TrustFooter() {
  return (
    <footer id="trust" className="bg-background">
      <section id="contact" className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Доверие и гарантии
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-balance text-foreground md:text-4xl">
              Работаем открыто и официально
            </h2>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              Официально зарегистрированный субъект. Каждый проект сопровождается
              договором и официальными чеками — вы точно знаете, за что платите.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {POINTS.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-gold/40"
              >
                <span className="flex size-11 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                  <p.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-gold/20 bg-gold/5 p-6 text-center">
            <p className="text-sm leading-relaxed text-pretty text-foreground/90">
              Официально зарегистрированный субъект. Работаем строго по договору
              как самозанятый{' '}
              <span className="font-semibold text-gold">
                (Ahmadaliyev Ahmadali Bahrom o&apos;g&apos;li)
              </span>
              . Выдаём официальные чеки через систему Soliq{' '}
              <span className="font-semibold text-gold">
                (Номер справки № 0013734857)
              </span>
              . Никаких скрытых платежей.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-md border border-gold/40 bg-gold/10 font-heading text-base font-bold text-gold">
              A
            </span>
            <span className="font-heading text-sm font-bold tracking-wide text-foreground">
              AXMADALIEV
              <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
                Digital Solutions
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Премиальная веб-разработка под ключ. Ташкент, Узбекистан.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-foreground">
            Контакты
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={CONTACTS.phoneHref}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-gold"
              >
                <Phone className="size-4 text-gold" />
                {CONTACTS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-gold"
              >
                <Send className="size-4 text-gold" />
                {CONTACTS.telegramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-foreground">
            Реквизиты
          </h4>
          <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            <p>
              Самозанятый:{' '}
              <span className="text-foreground/90">{LEGAL.fullName}</span>
            </p>
            <p>
              Справка{' '}
              <span className="text-foreground/90">{LEGAL.certificateNo}</span>{' '}
              от {LEGAL.registeredDate}
            </p>
            <p>Чеки через систему Soliq</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground md:flex-row md:px-6">
          <p>
            © {new Date().getFullYear()} AXMADALIEV DIGITAL SOLUTIONS. Все права
            защищены.
          </p>
          <p>Работаем официально и по договору</p>
        </div>
      </div>
    </footer>
  )
}
