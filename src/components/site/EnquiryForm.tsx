'use client'
import { useEffect, useRef, useState } from 'react'
import type { FormSetting } from '@/payload-types'

type Needed = 'name' | 'email' | 'message'
type Errors = Partial<Record<Needed, string>>
const order: Needed[] = ['name', 'email', 'message']
const stored = () => { try { return localStorage.getItem('km_src') } catch { return null } }
const outside = () => (document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer.split('?')[0] : '')

export function EnquiryForm({ s, id, page, full }: { s: Omit<FormSetting, 'notify'>; id: string; page: string; full?: boolean }) {
  const [errors, setErrors] = useState<Errors>({})
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [scripted, setScripted] = useState(false)
  const tried = useRef(false)
  const thanks = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => { setScripted(true); try { if (!stored() && outside()) localStorage.setItem('km_src', outside()) } catch { /* private mode */ } }, [])
  useEffect(() => { if (done) thanks.current?.focus() }, [done])

  const check: Record<Needed, (v: string) => string> = {
    name: (v) => (v.trim() ? '' : s.errors?.name || 'Add your name'),
    email: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? '' : s.errors?.email || 'Check the email address'),
    message: (v) => (v.trim().length > 4 ? '' : s.errors?.message || 'Write a line'),
  }
  const value = (n: Needed) => (form.current?.elements.namedItem(n) as HTMLInputElement).value
  const focus = (n: Needed) => (form.current?.elements.namedItem(n) as HTMLInputElement).focus()

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    tried.current = true
    setProblem('')
    const bad: Errors = Object.fromEntries(order.map((n) => [n, check[n](value(n))]).filter(([, m]) => m))
    setErrors(bad)
    const first = order.find((n) => bad[n])
    if (first) return focus(first)
    const data = Object.fromEntries(new FormData(e.currentTarget))
    data.source = (new URLSearchParams(location.search).get('utm_source') || stored() || outside()).slice(0, 190)
    setBusy(true)
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Errors; message?: string }
      if (out.ok) { window.gtag?.('event', 'generate_lead', { form: 'enquiry' }); return setDone(true) }
      if (out.errors) { setErrors(out.errors); const f = order.find((n) => out.errors![n]); if (f) focus(f) }
      else setProblem(out.message || s.errors?.failed || 'It did not go through. Please try again.')
    } catch {
      setProblem('No connection. Your words are still here, so try again in a moment.')
    } finally { setBusy(false) }
  }

  if (done) return (
    <div className="fmw" id="form" aria-live="polite"><div ref={thanks} className="on dn" tabIndex={-1}><h2 className="d s3 kb">{s.doneTitle}</h2><p className="p kb">{s.doneText}</p></div></div>
  )

  const field = (name: string, label: string | null | undefined, props: React.InputHTMLAttributes<HTMLInputElement> = {}, big?: boolean) => {
    const error = errors[name as Needed]
    const shared = { id: id + name, name, 'aria-describedby': `${id}${name}e`, 'aria-invalid': error ? true : undefined }
    return (
      <div className="fd"><label htmlFor={id + name}>{label}</label>
        {big ? <textarea rows={3} maxLength={5000} required {...shared} /> : <input {...shared} {...props} />}
        <span className="ln" /><p id={`${id}${name}e`} className="er">{error}</p></div>
    )
  }
  return (
    <div className="fmw" id="form" aria-live="polite">
      <form data-clarity-mask="true" ref={form} className="fm on" method="post" action="/api/enquiry" noValidate={scripted} onSubmit={send}
        onInput={(e) => { const n = (e.target as HTMLInputElement).name as Needed; if (tried.current && check[n]) setErrors((was) => ({ ...was, [n]: check[n]((e.target as HTMLInputElement).value) })) }}>
        <input type="hidden" name="page" value={page} />
        <div className="hp" aria-hidden="true"><label htmlFor={`${id}website`}>Leave this empty</label><input id={`${id}website`} name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="f2">
          {field('name', s.nameLabel, { autoComplete: 'name', maxLength: 120, required: true })}
          {field('email', s.emailLabel, { type: 'email', inputMode: 'email', autoComplete: 'email', maxLength: 190, required: true })}
        </div>
        {field('message', s.messageLabel, {}, true)}
        {full && Boolean(s.topics?.length) && (
          <fieldset className="tpk"><legend className="lb2">{s.topicLabel} <span>Optional</span></legend>
            <div className="ch1">{s.topics!.map((t) => <label key={t} className="cp pk"><input type="radio" name="topic" value={t} /><span>{t}</span></label>)}</div></fieldset>
        )}
        {full && s.moreLabel && (
          <details className="mr"><summary className="lk">{s.moreLabel}</summary><div className="f2">{field('budget', s.budgetLabel, { maxLength: 120 })}{field('timing', s.timingLabel, { maxLength: 120 })}</div></details>
        )}
        <p className="er big">{problem}</p>
        <div className="fs"><button type="submit" className="b dark" aria-busy={busy || undefined}>{busy ? s.sending : s.button}</button>
          <p className="sm kb">{s.privacyNote} {s.privacy?.url && <a href={s.privacy.url}>{s.privacy.label}</a>}</p></div>
      </form>
    </div>
  )
}
