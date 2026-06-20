import { type NextRequest, NextResponse } from 'next/server'

// Server-side handler that forwards leads to Telegram.
// Configure these in your Project Environment Variables:
//   TELEGRAM_BOT_TOKEN  — token from @BotFather
//   TELEGRAM_CHAT_ID    — your chat / channel id (e.g. from @userinfobot)
// Keeping the token on the server (not in client JS) is the secure approach.

type LeadPayload = {
  name?: string
  phone?: string
  source?: string
  // Optional quiz answers
  sphere?: string
  style?: string
  goal?: string
  estimate?: string
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export async function POST(request: NextRequest) {
  let data: LeadPayload
  try {
    data = (await request.json()) as LeadPayload
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const name = (data.name ?? '').toString().trim()
  const phone = (data.phone ?? '').toString().trim()

  if (!name || !phone) {
    return NextResponse.json(
      { error: 'Имя и телефон обязательны' },
      { status: 422 },
    )
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  // Build a clean, readable message
  const lines = [
    '<b>🟡 Новая заявка — AXMADALIEV DIGITAL SOLUTIONS</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(name)}`,
    `<b>Телефон:</b> ${escapeHtml(phone)}`,
    data.source ? `<b>Источник:</b> ${escapeHtml(data.source)}` : '',
    data.sphere ? `<b>Сфера:</b> ${escapeHtml(data.sphere)}` : '',
    data.style ? `<b>Стиль:</b> ${escapeHtml(data.style)}` : '',
    data.goal ? `<b>Задача:</b> ${escapeHtml(data.goal)}` : '',
    data.estimate ? `<b>Ориент. стоимость:</b> ${escapeHtml(data.estimate)}` : '',
  ].filter(Boolean)

  const text = lines.join('\n')

  if (!token || !chatId) {
    console.log(
      '[v0] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set. Lead received:\n' +
        text,
    )
    return NextResponse.json(
      {
        error:
          'Telegram не настроен. Добавьте TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в переменные окружения.',
      },
      { status: 503 },
    )
  }

  try {
    const tgResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      },
    )

    if (!tgResponse.ok) {
      const detail = await tgResponse.text()
      console.log('[v0] Telegram API error:', detail)
      return NextResponse.json(
        { error: 'Не удалось отправить в Telegram' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.log('[v0] Lead send failed:', (error as Error).message)
    return NextResponse.json(
      { error: 'Ошибка сети при отправке' },
      { status: 500 },
    )
  }
}
