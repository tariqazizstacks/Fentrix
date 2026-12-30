import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { site } from '@/config/site'
import { validateContact, type ContactErrors, type ContactValues } from '@/utils/validation'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'no-backend'
const empty: ContactValues = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [values, setValues] = useState<ContactValues>(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const set = (k: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)}`

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (honeypot) return // bot
    const errs = validateContact(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (!site.formEndpoint) { setStatus('no-backend'); return }

    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading title="Contact us" text="Tell us what you are building. We will reply with questions and next steps." />
          <Reveal>
            <ul className="grid gap-5">
              <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-surface text-brand"><Mail size={20} /></span>
                <a href={`mailto: 'fentrixtechnologies@gmail.com'`} className="hover:text-ember-soft">{site.email}</a></li>
              {site.address && <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-surface text-brand"><MapPin size={20} /></span>{site.address}</li>}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <form onSubmit={onSubmit} noValidate className="dual-border grid gap-5 rounded-3xl bg-card p-7 md:p-10" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" id="c-name" error={errors.name}><input id="c-name" className="input" autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} /></Field>
              <Field label="Email" id="c-email" error={errors.email}><input id="c-email" type="email" className="input" autoComplete="email" value={values.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} /></Field>
            </div>
            <Field label="Subject" id="c-subject" error={errors.subject}><input id="c-subject" className="input" value={values.subject} onChange={set('subject')} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'c-subject-err' : undefined} /></Field>
            <Field label="Message" id="c-message" error={errors.message}><textarea id="c-message" rows={6} className="input resize-y" value={values.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined} /></Field>
            <div aria-hidden className="absolute -left-[9999px]"><label>Leave empty<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label></div>

            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} /></Button>
            </div>

            <div aria-live="polite" className="text-sm">
              {status === 'sent' && <p className="rounded-xl bg-neon/10 p-4 text-brand">Thank you. Your message was delivered to our form service and we will reply by email.</p>}
              {status === 'error' && <p className="rounded-xl bg-ember/10 p-4 text-ember-soft">Sorry, the message could not be sent. Please try again or email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
              {status === 'no-backend' && (
                <div className="rounded-xl bg-ember/10 p-4 text-muted">
                  <p className="text-ember-soft">Nothing has been sent yet.</p>
                  <p className="mt-1">Online sending is not enabled on this site. Your details are valid, so you can send them from your own email app:</p>
                  <a href={mailto} className="mt-3 inline-flex font-semibold text-brand underline hover:text-ember-soft">Open email app with my message</a>
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-ember-soft">{error}</p>}
    </div>
  )
}
