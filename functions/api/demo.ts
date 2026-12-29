/**
 * Cloudflare Pages Function: POST /api/demo. Tells the owner about a demo request, by Discord and by email.
 * Each channel is on when its secrets are set (see DEPLOY.md). The visitor hears "sent" as soon as one channel took
 * the request, while the other finishes in the background, and "not sent" when none did. It never pretends.
 */
interface Env {
  /** Discord, Slack or Google Chat webhook */
  LEAD_WEBHOOK_URL?: string
  /** Cloudflare Email Service. Pages has no email binding, so this uses the REST API. */
  LEAD_EMAIL_TOKEN?: string
  LEAD_EMAIL_ACCOUNT_ID?: string
  LEAD_EMAIL_FROM?: string
  LEAD_EMAIL_TO?: string
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').trim().slice(0, max) : '')
const reply = (status: number, ok: boolean) => Response.json({ ok }, { status })

export async function onRequestPost({ request, env, waitUntil }: { request: Request; env: Env; waitUntil: (p: Promise<unknown>) => void }): Promise<Response> {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return reply(400, false)
  }
  if (!body || typeof body !== 'object') return reply(400, false)
  if (clean(body.website, 10)) return reply(200, true) // honeypot

  const name = clean(body.name, 120)
  const phone = clean(body.phone, 120)
  const clinic = clean(body.clinic, 120)
  if (!name || !phone || !clinic) return reply(400, false)

  const text = [`ขอนัดเดโม Dentsis`, `ชื่อ: ${name}`, `โทร: ${phone}`, `คลินิก: ${clinic}`, `จำนวนหมอ: ${clean(body.dentists, 10) || '-'}`, `ข้อความ: ${clean(body.message, 1000) || '-'}`].join('\n')
  const channels = [viaWebhook(env, text), viaEmail(env, `ขอนัดเดโม: ${clinic.replace(/\s+/g, ' ')}`, text)].filter((c): c is Promise<boolean> => c !== null)
  if (!channels.length) return reply(503, false)
  waitUntil(Promise.all(channels)) // lets the slower channel finish after the reply
  const ok = await firstAccepted(channels)
  return reply(ok ? 200 : 502, ok)
}

/** true as soon as one channel accepts, false once all have failed */
const firstAccepted = (channels: Promise<boolean>[]) =>
  Promise.any(channels.map((c) => c.then((ok) => ok || Promise.reject()))).then(
    () => true,
    () => false,
  )

/** null when the channel is not set up */
function viaWebhook(env: Env, text: string): Promise<boolean> | null {
  const url = env.LEAD_WEBHOOK_URL
  if (!url) return null
  // "text" is read by Slack and Google Chat, "content" by Discord
  return deliver('webhook', () => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, content: text, allowed_mentions: { parse: [] } }) }))
}

function viaEmail(env: Env, subject: string, text: string): Promise<boolean> | null {
  const { LEAD_EMAIL_TOKEN: token, LEAD_EMAIL_ACCOUNT_ID: account, LEAD_EMAIL_FROM: from, LEAD_EMAIL_TO: to } = env
  if (!token || !account || !from || !to) return null
  return deliver('email', () =>
    fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/email/sending/send`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ to, from, subject, text }),
    }),
  )
}

/** One retry when told to slow down. Logs the status and time only, never the visitor's details. */
async function deliver(channel: string, send: () => Promise<Response>): Promise<boolean> {
  const start = Date.now()
  try {
    let res = await send()
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 1500))
      res = await send()
    }
    const line = ['demo request:', channel, 'answered', res.status, 'in', Date.now() - start, 'ms']
    if (res.ok) console.log(...line)
    else console.error(...line)
    return res.ok
  } catch {
    console.error('demo request:', channel, 'could not be reached')
    return false
  }
}
