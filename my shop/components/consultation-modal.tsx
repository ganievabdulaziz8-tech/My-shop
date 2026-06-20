'use client'

import { useEffect, useState, useCallback } from 'react'
import { X, Loader2, CheckCircle2, Phone, Send } from 'lucide-react'
import { CONTACTS, submitLead } from '@/lib/contacts'

export type ConsultPrefill = {
  source?: string
  sphere?: string
  style?: string
  goal?: string
  estimate?: string
}

const OPEN_EVENT = 'open-consultation'

// Helper used by trigger buttons anywhere in the app
export function openConsultation(detail: ConsultPrefill = {}) {
  window.dispatchEvent(new CustomEvent<ConsultPrefill>(OPEN_EVENT, { detail }))
}

export function ConsultationModal() {
  const [open, setOpen] = useState(false)
  const [prefill, setPrefill] = useState<ConsultPrefill>({})
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>(
    'idle',
  )
  const [errorMsg, setErrorMsg] = useState('')

  const close = useCallback(() => {
    setOpen(false)
    // reset after the closing animation
    setTimeout(() => {
      setStatus('idle')
      setName('')
      setPhone('')
      setErrorMsg('')
    }, 250)
  }, [])

  useEffect(() => {
    function handleOpen(e: Event) {
      const detail = (e as CustomEvent<ConsultPrefill>).detail ?? {}
      setPrefill(detail)
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, handleOpen)
    return () => window.removeEventListener(OPEN_EVENT, handleOpen)
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    if (open) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setStatus('sending')
    setErrorMsg('')
    try {
      await submitLead({
        name,
        phone,
        source: prefill.source ?? 'Модальное окно «Консультация»',
        sphere: prefill.sphere,
        style: prefill.style,
        goal: prefill.goal,
        estimate: prefill.estimate,
      })
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setErrorMsg((err as Error).message)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Заказать консультацию"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={close}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-gold/20 bg-card p-6 shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-300 md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-royal/25 blur-[90px]"
        />
        <button
          onClick={close}
          aria-label="Закрыть"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="size-4" />
        </button>

        {status === 'done' ? (
          <div className="relative flex flex-col items-center py-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-gold/15 text-gold">
              <CheckCircle2 className="size-8" />
            </span>
            <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
              Заявка успешно отправлена!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Ахмадали свяжется с вами в течение 15 минут.
            </p>
            <button
              onClick={close}
              className="mt-6 rounded-md bg-gold px-6 py-2.5 font-semibold text-gold-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              Отлично
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Заказать консультацию
            </span>
            <h3 className="mt-2 font-heading text-2xl font-bold text-foreground">
              Обсудим ваш проект
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Оставьте контакты — перезвоним и предложим решение под вашу задачу.
            </p>

            {prefill.estimate && (
              <div className="mt-4 rounded-lg border border-gold/20 bg-gold/5 p-3 text-sm text-foreground/90">
                <span className="font-semibold text-gold">Ваш расчёт: </span>
                {prefill.estimate}
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="c-name"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Ваше имя
                </label>
                <input
                  id="c-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Как к вам обращаться"
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
                />
              </div>
              <div>
                <label
                  htmlFor="c-phone"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Телефон
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="+998 __ ___ __ __"
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
                />
              </div>
            </div>

            {status === 'error' && (
              <p className="mt-3 text-sm text-destructive">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-7 py-3.5 font-semibold text-gold-foreground transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Отправляем…
                </>
              ) : (
                'Отправить заявку'
              )}
            </button>

            <div className="mt-5 flex items-center justify-center gap-5 border-t border-border/60 pt-5 text-sm">
              <a
                href={CONTACTS.phoneHref}
                className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-gold"
              >
                <Phone className="size-4" />
                Позвонить
              </a>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-gold"
              >
                <Send className="size-4" />
                Telegram
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
