export const CONTACTS = {
  phoneDisplay: '+998 94 798 78 66',
  phoneHref: 'tel:+998947987866',
  telegramHandle: '@AhmadalievAhmadali',
  telegramHref: 'https://t.me/AhmadalievAhmadali',
} as const

export const LEGAL = {
  fullName: "Ahmadaliyev Ahmadali Bahrom o'g'li",
  status: 'Самозанятый',
  certificateNo: '№ 0013734857',
  registeredDate: '19.06.2026',
  authority: 'ДСИ Яшнабадского района г. Ташкента',
} as const

export type LeadInput = {
  name: string
  phone: string
  source?: string
  sphere?: string
  style?: string
  goal?: string
  estimate?: string
}

export async function submitLead(input: LeadInput) {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string }
    throw new Error(data.error ?? 'Не удалось отправить заявку')
  }
  return true
}
