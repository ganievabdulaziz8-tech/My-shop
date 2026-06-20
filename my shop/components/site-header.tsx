import { Phone, Send } from 'lucide-react'
import { CONTACTS } from '@/lib/contacts'
import { ConsultTrigger } from './consult-trigger'

const NAV = [
  { href: '#hero', label: 'Главная' },
  { href: '#about', label: 'О нас' },
  { href: '#solutions', label: 'Услуги' },
  { href: '#quiz', label: 'Рассчитать стоимость' },
  { href: '#contact', label: 'Контакты' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 md:px-6">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md border border-gold/40 bg-gold/10 font-heading text-lg font-bold text-gold">
            A
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-sm font-bold tracking-wide text-foreground md:text-base">
              AXMADALIEV
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Digital Solutions
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONTACTS.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="hidden size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:flex"
          >
            <Send className="size-4" />
          </a>
          <a
            href={CONTACTS.phoneHref}
            className="hidden items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-gold md:flex"
          >
            <Phone className="size-4 text-gold" />
            {CONTACTS.phoneDisplay}
          </a>
          <ConsultTrigger
            prefill={{ source: 'Кнопка в шапке' }}
            className="rounded-md border border-gold/50 px-4 py-2 text-sm font-medium text-gold transition-all duration-300 hover:bg-gold hover:text-gold-foreground"
          >
            Консультация
          </ConsultTrigger>
        </div>
      </div>
    </header>
  )
}
