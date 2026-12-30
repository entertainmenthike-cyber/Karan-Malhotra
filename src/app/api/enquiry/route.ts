import { createHmac } from 'node:crypto'
import { payload } from '@/lib/data'
import { siteUrl } from '@/lib/url'

const HOUR = 3_600_000
const line = (v: unknown, n: number) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n)
const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
type Answer = { ok: boolean; message?: string; errors?: Record<string, string> }

export async function POST(req: Request) {
  const json = (req.headers.get('content-type') || '').includes('application/json')
  const headers = { 'Cache-Control': 'no-store' }
  // Without scripts the browser posts the form itself, so it gets a small page back.
  const say = (status: number, a: Answer, done = 'Thank you.', text = 'Your message has arrived.') => json ? Response.json(a, { status, headers }) : new Response(
    `<!doctype html><html lang="en-IN"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Contact</title><body style="background:#0E2A21;color:#F3F0DC;font:20px/1.5 sans-serif;padding:10vh 6vw"><h1>${escape(a.ok ? done : 'Not sent yet')}</h1><p>${escape(a.ok ? text : a.message || Object.values(a.errors ?? {}).join('. '))}</p><p><a style="color:#F2B632" href="/contact/">Back to the form</a></p>`,
    { status, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } })

  const origin = req.headers.get('origin')
  if (origin) {
    let host = ''
    try { host = new URL(origin).host } catch { /* treated as a stranger below */ }
    if (host !== req.headers.get('host') && host !== new URL(siteUrl).host) return say(403, { ok: false, message: 'Please use the form on this website.' })
  }
  if (Number(req.headers.get('content-length') || 0) > 40_000) return say(413, { ok: false, message: 'That message is too long.' })

  let b: Record<string, unknown> = {}
  try {
    const got = json ? await req.json() : Object.fromEntries(await req.formData())
    if (got && typeof got === 'object' && !Array.isArray(got)) b = got
  } catch { return say(400, { ok: false, message: 'Please use the form.' }) }

  const p = await payload()
  const s = await p.findGlobal({ slug: 'form-settings', depth: 0 })
  const thanks = [s.doneTitle || undefined, s.doneText || undefined] as const
  if (line(b.website, 200)) return say(200, { ok: true }, ...thanks) // The hidden trap: only robots fill it.

  const name = line(b.name, 120), email = line(b.email, 190).toLowerCase()
  const message = (typeof b.message === 'string' ? b.message : '').replace(/\u0000/g, '').trim().slice(0, 5000)
  const errors: Record<string, string> = {}
  if (!name) errors.name = s.errors?.name || 'Add your name'
  if (!/^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]{2,}$/.test(email)) errors.email = s.errors?.email || 'Check the email address'
  if (message.length < 5) errors.message = s.errors?.message || 'Write a line'
  if (Object.keys(errors).length) return say(422, { ok: false, errors })

  const ip = req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const sender = createHmac('sha256', p.secret).update(ip).digest('hex').slice(0, 32)
  const createdAt = { greater_than: new Date(Date.now() - HOUR).toISOString() }
  try {
    const [mine, all] = await Promise.all([
      p.count({ collection: 'enquiries', where: { and: [{ sender: { equals: sender } }, { createdAt }] } }),
      p.count({ collection: 'enquiries', where: { createdAt } }),
    ])
    if (mine.totalDocs >= 5 || all.totalDocs >= 100) return say(429, { ok: false, message: 'That is a lot of messages. Please try again in an hour.' })
    const topic = line(b.topic, 120)
    const saved = await p.create({ collection: 'enquiries', data: {
      name, email, message, sender, status: 'new', topic: s.topics?.includes(topic) ? topic : undefined,
      budget: line(b.budget, 120), timing: line(b.timing, 120), page: line(b.page, 190), source: line(b.source, 190),
    } })
    if (s.notify && process.env.RESEND_API_KEY) {
      // The enquiry is already safe, so a mail problem never turns into a lost message.
      const row = (k: string, v?: string | null) => (v ? `${k}: ${v}\n` : '')
      await p.sendEmail({ to: s.notify, replyTo: email, subject: `New enquiry from ${name}`,
        text: row('Name', name) + row('Email', email) + row('About', saved.topic) + row('Budget', saved.budget) + row('Timing', saved.timing) + row('Page', saved.page) + row('Came from', saved.source) + `\n${message}\n` })
        .catch((err: unknown) => p.logger.error({ err }, 'Enquiry saved, but the alert email failed'))
    }
    return say(200, { ok: true }, ...thanks)
  } catch (err) {
    p.logger.error({ err }, 'Enquiry not saved')
    return say(502, { ok: false, message: s.errors?.failed || 'It did not go through. Please try again.' })
  }
}
