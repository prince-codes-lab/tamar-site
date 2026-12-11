'use client'

import { useId, useMemo, useRef, useState } from 'react'

type FormType = 'survivor' | 'volunteer' | 'partner' | 'general'
type Errors = Record<string, string>

const CONFIRM: Record<FormType, string> = {
  survivor:
    'Thank you. Your message is safe with us. Someone from our team will reach out in the way you chose.',
  volunteer: 'Thank you for offering your time. We will be in touch soon.',
  partner: 'Thank you for reaching out. We will be in touch soon to talk about working together.',
  general: 'Thank you. We have your message and will reply soon.',
}

const inputCls =
  'mt-2 block w-full rounded-xl border border-navy/25 bg-white px-4 py-3 text-navy placeholder:text-navy-80/70 focus:border-navy focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold'

export function SubmissionForm({ formType, onNavy = false }: { formType: FormType; onNavy?: boolean }) {
  const uid = useId()
  const clientToken = useMemo(() => crypto.randomUUID(), [])
  const [pending, setPending] = useState(false)
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [method, setMethod] = useState<string>('')
  const [safe, setSafe] = useState<string>('')
  const sending = useRef(false)
  const statusRef = useRef<HTMLDivElement>(null)

  const id = (n: string) => `${uid}-${n}`
  const survivor = formType === 'survivor'
  const muted = onNavy ? 'text-white/80' : 'text-navy-80'

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending.current) return // ignore a second tap while the first is on its way
    sending.current = true
    setPending(true)
    setFormError(null)
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, formType, clientToken }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok) {
        setDone(true)
        return
      }
      if (res.status === 400 && json.errors) {
        setErrors(json.errors)
        setFormError('Please check the highlighted answers below.')
      } else {
        setFormError(
          json.error ||
            "Sorry — your message didn't send. Your words are still here. Please try again, or reach us by phone or WhatsApp.",
        )
      }
    } catch {
      setFormError(
        "Sorry — your message didn't send. Your words are still here. Please try again, or reach us by phone or WhatsApp.",
      )
    } finally {
      sending.current = false
      setPending(false)
      statusRef.current?.focus()
    }
  }

  if (done) {
    return (
      <div role="status" className={`rounded-[var(--radius-soft)] p-6 text-lg ${onNavy ? 'bg-white/10' : 'bg-lilac-20'}`}>
        {CONFIRM[formType]}
      </div>
    )
  }

  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={id(`${name}-err`)} className={`mt-2 font-medium ${onNavy ? 'text-white' : 'text-navy'}`}>
        <span aria-hidden="true">⚠︎ </span>
        {errors[name]}
      </p>
    ) : null
  const describedBy = (name: string, hint?: boolean) =>
    [hint ? id(`${name}-hint`) : null, errors[name] ? id(`${name}-err`) : null].filter(Boolean).join(' ') || undefined

  const radio = (name: string, value: string, label: string, current: string, set: (v: string) => void) => (
    <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3">
      <input
        type="radio"
        name={name}
        value={value}
        checked={current === value}
        onChange={() => set(value)}
        className="h-5 w-5 accent-[var(--color-navy)]"
      />
      {label}
    </label>
  )

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6" aria-describedby={id('privacy')}>
      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {formError && (
          <p className={`rounded-xl p-4 font-medium ${onNavy ? 'bg-white/10' : 'bg-gold-20'}`}>{formError}</p>
        )}
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor={id('name')} className="font-semibold">
          {survivor ? 'What should we call you? (optional — a nickname is fine)' : 'Your name'}
        </label>
        <input
          id={id('name')}
          name="name"
          autoComplete={survivor ? 'off' : 'name'}
          className={inputCls}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy('name')}
        />
        {fieldError('name')}
      </div>

      {formType === 'partner' && (
        <div>
          <label htmlFor={id('organisation')} className="font-semibold">Organisation</label>
          <input id={id('organisation')} name="organisation" autoComplete="organization" className={inputCls} aria-invalid={Boolean(errors.organisation)} aria-describedby={describedBy('organisation')} />
          {fieldError('organisation')}
        </div>
      )}

      <fieldset aria-describedby={describedBy('contactMethod')}>
        <legend className="font-semibold">How would you like us to reach you?</legend>
        <div className="mt-2 flex flex-wrap gap-x-8">
          {radio('contactMethod', 'whatsapp', 'WhatsApp', method, setMethod)}
          {radio('contactMethod', 'phone', 'Phone call', method, setMethod)}
          {radio('contactMethod', 'email', 'Email', method, setMethod)}
        </div>
        {fieldError('contactMethod')}
      </fieldset>

      <div>
        <label htmlFor={id('contactValue')} className="font-semibold">
          {method === 'email' ? 'Your email address' : method ? 'Your number' : 'Your number or email address'}
        </label>
        <input
          id={id('contactValue')}
          name="contactValue"
          type={method === 'email' ? 'email' : 'text'}
          inputMode={method === 'email' ? 'email' : method ? 'tel' : 'text'}
          autoComplete="off"
          className={inputCls}
          aria-invalid={Boolean(errors.contactValue)}
          aria-describedby={describedBy('contactValue')}
        />
        {fieldError('contactValue')}
      </div>

      {survivor && (
        <fieldset aria-describedby={describedBy('safeToLeaveMessage', true)}>
          <legend className="font-semibold">Is it safe for us to leave a message?</legend>
          <p id={id('safeToLeaveMessage-hint')} className={`mt-1 text-[0.95rem] ${muted}`}>
            We will never leave a message unless you say it is safe.
          </p>
          <div className="mt-2 flex flex-wrap gap-x-8">
            {radio('safeToLeaveMessage', 'yes', 'Yes', safe, setSafe)}
            {radio('safeToLeaveMessage', 'no', 'No', safe, setSafe)}
            {radio('safeToLeaveMessage', 'sometimes', 'Only at certain times', safe, setSafe)}
          </div>
          {fieldError('safeToLeaveMessage')}
          {safe === 'sometimes' && (
            <div className="mt-4">
              <label htmlFor={id('safeTimes')} className="font-semibold">When is a safe time?</label>
              <input id={id('safeTimes')} name="safeTimes" autoComplete="off" className={inputCls} />
            </div>
          )}
        </fieldset>
      )}

      <div>
        <label htmlFor={id('message')} className="font-semibold">
          {survivor
            ? "Anything you'd like to share (only what you're comfortable with)"
            : formType === 'volunteer'
              ? 'How would you like to help? (optional)'
              : 'Your message'}
        </label>
        <textarea
          id={id('message')}
          name="message"
          rows={6}
          className={inputCls}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
        />
        {fieldError('message')}
      </div>

      <p id={id('privacy')} className={`text-[0.95rem] ${muted}`}>
        {survivor
          ? 'Only our support team can read this. We never share it, and you decide what happens next.'
          : 'We only use these details to reply to you.'}
      </p>

      <div>
        <button
          type="submit"
          disabled={pending}
          aria-disabled={pending}
          className={`inline-flex min-h-12 items-center rounded-full px-8 py-3 font-semibold transition-colors disabled:opacity-70 ${
            onNavy ? 'bg-white text-navy hover:bg-lilac-20' : 'bg-navy text-white hover:bg-navy-80'
          }`}
        >
          {pending ? 'Sending…' : 'Send'}
        </button>
      </div>
    </form>
  )
}
