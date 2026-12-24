/**
 * Cloudflare Pages Function: POST /api/demo. Passes a demo request on to LEAD_WEBHOOK_URL (a Pages secret).
 * Without the secret it answers 503, so the form tells the visitor it did not send. It never pretends.
 */
interface Env {
  LEAD_WEBHOOK_URL?: string
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').trim().slice(0, max) : '')
const reply = (status: number, ok: boolean) => Response.json({ ok }, { status })

export async function onRequestPost({ request, env }: { request: Request; env: Env }): Promise<Response> {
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
  if (!env.LEAD_WEBHOOK_URL) return reply(503, false)

  const text = [`ขอนัดเดโม Dentsis`, `ชื่อ: ${name}`, `โทร: ${phone}`, `คลินิก: ${clinic}`, `จำนวนหมอ: ${clean(body.dentists, 10) || '-'}`, `ข้อความ: ${clean(body.message, 1000) || '-'}`].join('\n')
  // "text" is read by Slack and Google Chat, "content" by Discord
  const post = () => fetch(env.LEAD_WEBHOOK_URL!, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, content: text, allowed_mentions: { parse: [] } }) })
  try {
    let res = await post()
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 1500))
      res = await post()
    }
    if (!res.ok) console.error('demo webhook answered', res.status)
    return reply(res.ok ? 200 : 502, res.ok)
  } catch {
    return reply(502, false)
  }
}
