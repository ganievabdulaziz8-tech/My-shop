'use client'

import { useState } from 'react'
import {
  Loader2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
} from 'lucide-react'
import { submitLead } from '@/lib/contacts'

type Option = { label: string; price: number }
type Step = { id: 'sphere' | 'style' | 'goal'; question: string; options: Option[] }

const STEPS: Step[] = [
  {
    id: 'sphere',
    question: 'Какая у вас сфера бизнеса?',
    options: [
      { label: 'Сфера услуг', price: 400 },
      { label: 'Торговля / Производство', price: 900 },
      { label: 'Крупный бренд / Доставка', price: 1500 },
    ],
  },
  {
    id: 'style',
    question: 'Какой визуальный стиль сайта вам ближе?',
    options: [
      { label: 'Строгий тёмный премиум', price: 200 },
      { label: 'Чистый светлый минимализм', price: 0 },
      { label: 'Яркий и креативный', price: 150 },
    ],
  },
  {
    id: 'goal',
    question: 'Какая главная задача сайта?',
    options: [
      { label: 'Принимать звонки и заявки', price: 0 },
      { label: 'Показывать каталог товаров', price: 300 },
      { label: 'Автоматизировать продажи и оплаты', price: 800 },
    ],
  },
]

const USD_TO_UZS = 12600

function formatUzs(usd: number) {
  const sum = Math.round((usd * USD_TO_UZS) / 100000) * 100000
  return new Intl.NumberFormat('ru-RU').format(sum) + ' сум'
}

type Answers = Record<Step['id'], Option | null>

export function QuizSection() {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({
    sphere: null,
    style: null,
    goal: null,
  })
  const [showResult, setShowResult] = useState(false)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>(
    'idle',
  )
  const [errorMsg, setErrorMsg] = useState('')

  const current = STEPS[stepIndex]
  const currentAnswer = answers[current.id]
  const progress = showResult
    ? 100
    : Math.round((stepIndex / STEPS.length) * 100)

  const total =
    (answers.sphere?.price ?? 0) +
    (answers.style?.price ?? 0) +
    (answers.goal?.price ?? 0)
  const estimateText = `$${total.toLocaleString('en-US')} · ~${formatUzs(total)}`

  function select(option: Option) {
    setAnswers((prev) => ({ ...prev, [current.id]: option }))
  }

  function next() {
    if (!currentAnswer) return
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1)
    } else {
      setShowResult(true)
    }
  }

  function back() {
    if (showResult) {
      setShowResult(false)
      return
    }
    if (stepIndex > 0) setStepIndex((i) => i - 1)
  }

  function reset() {
    setAnswers({ sphere: null, style: null, goal: null })
    setStepIndex(0)
    setShowResult(false)
    setStatus('idle')
    setName('')
    setPhone('')
    setErrorMsg('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setStatus('sending')
    setErrorMsg('')
    try {
      await submitLead({
        name,
        phone,
        source: 'Квиз-конструктор',
        sphere: answers.sphere?.label,
        style: answers.style?.label,
        goal: answers.goal?.label,
        estimate: estimateText,
      })
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setErrorMsg((err as Error).message)
    }
  }

  return (
    <section id="quiz" className="border-b border-border/60">
      <div className="mx-auto max-w-3xl px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Рассчитать стоимость
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-balance text-foreground md:text-4xl">
            Соберите свой проект за 3 шага
          </h2>
          <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
            Ответьте на три вопроса — и получите ориентировочную стоимость прямо
            на сайте.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
          {/* progress bar */}
          <div className="h-1.5 w-full bg-secondary">
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-6 md:p-10">
            {!showResult ? (
              <div
                key={current.id}
                className="animate-in fade-in slide-in-from-right-4 duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Шаг {stepIndex + 1} из {STEPS.length}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-bold text-foreground md:text-2xl">
                  {current.question}
                </h3>

                <div className="mt-6 grid gap-3">
                  {current.options.map((opt) => {
                    const selected = currentAnswer?.label === opt.label
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => select(opt)}
                        aria-pressed={selected}
                        className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left transition-all duration-200 ${
                          selected
                            ? 'border-gold bg-gold/10 text-foreground'
                            : 'border-border bg-background text-foreground/90 hover:border-gold/50 hover:bg-secondary'
                        }`}
                      >
                        <span className="font-medium">{opt.label}</span>
                        <span
                          className={`flex size-5 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? 'border-gold bg-gold text-gold-foreground'
                              : 'border-muted-foreground/40'
                          }`}
                        >
                          {selected && <CheckCircle2 className="size-4" />}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={back}
                    disabled={stepIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="size-4" />
                    Назад
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    disabled={!currentAnswer}
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-2.5 font-semibold text-gold-foreground transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {stepIndex === STEPS.length - 1 ? 'Узнать стоимость' : 'Далее'}
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-3 duration-400">
                {status === 'done' ? (
                  <div className="flex flex-col items-center py-6 text-center">
                    <span className="flex size-14 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <CheckCircle2 className="size-8" />
                    </span>
                    <h3 className="mt-5 font-heading text-2xl font-bold text-foreground">
                      Заявка успешно отправлена!
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                      Ахмадали свяжется с вами в течение 15 минут и зафиксирует
                      рассчитанную стоимость.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-6 inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-gold/60 hover:text-gold"
                    >
                      <RefreshCw className="size-4" />
                      Рассчитать заново
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="relative overflow-hidden rounded-xl border border-gold/30 bg-gold/5 p-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-royal/20 blur-[80px]"
                      />
                      <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                        Ваш идеальный проект
                      </span>
                      <p className="relative mt-3 leading-relaxed text-pretty text-foreground">
                        <span className="font-semibold text-gold">
                          {answers.sphere?.label}
                        </span>{' '}
                        в стиле{' '}
                        <span className="font-semibold text-gold">
                          «{answers.style?.label}»
                        </span>{' '}
                        для задачи{' '}
                        <span className="font-semibold text-gold">
                          «{answers.goal?.label}»
                        </span>
                        .
                      </p>
                      <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1 border-t border-gold/20 pt-5">
                        <span className="text-sm text-muted-foreground">
                          Ориентировочная стоимость:
                        </span>
                        <span className="font-heading text-3xl font-bold text-gold">
                          ${total.toLocaleString('en-US')}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          ~{formatUzs(total)}
                        </span>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-6">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Введите имя и телефон, чтобы зафиксировать эту стоимость
                        и отправить проект инженеру.
                      </p>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          placeholder="Ваше имя"
                          aria-label="Ваше имя"
                          className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
                        />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          placeholder="+998 __ ___ __ __"
                          aria-label="Телефон"
                          className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
                        />
                      </div>

                      {status === 'error' && (
                        <p className="mt-3 text-sm text-destructive">
                          {errorMsg}
                        </p>
                      )}

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="button"
                          onClick={back}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <ArrowLeft className="size-4" />
                          Изменить ответы
                        </button>
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-7 py-3 font-semibold text-gold-foreground transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {status === 'sending' ? (
                            <>
                              <Loader2 className="size-4 animate-spin" />
                              Отправляем…
                            </>
                          ) : (
                            'Зафиксировать стоимость'
                          )}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
