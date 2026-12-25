export interface ContactValues { name: string; email: string; subject: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactValues, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 20) e.message = 'Please write at least 20 characters so we can help.'
  if (v.message.length > 3000) e.message = 'Please keep the message under 3000 characters.'
  return e
}
