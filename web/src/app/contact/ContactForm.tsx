'use client'

import * as React from 'react'
import { CheckCircle2, Send } from 'lucide-react'

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'cd8b72d2-3d17-4005-b941-3db8837bf766'

export function ContactForm() {
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = React.useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', WEB3FORMS_KEY)
    formData.append('subject', 'New Message from mizuopeck.com')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const json = (await res.json()) as { success?: boolean; message?: string }
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Unable to send message right now.')
      }
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="border border-ink/20 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-vermilion" />
        <h3 className="mt-3 font-serif text-2xl text-ink">Thank You</h3>
        <p className="mt-2 text-sm text-slate">
          Your message has been sent. We appreciate you reaching out.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 border border-ink px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:bg-ink hover:text-alabaster"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label
          htmlFor="contact-name"
          className="block text-[11px] font-semibold tracking-[0.2em] text-slate uppercase"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          placeholder="Your full name"
          className="mt-2 w-full border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-[11px] font-semibold tracking-[0.2em] text-slate uppercase"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="mt-2 w-full border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-semibold tracking-[0.2em] text-slate uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="For an autographed photo to be mailed to you, please include your full name and mailing address."
          className="mt-2 w-full border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p className="border border-vermilion/30 bg-vermilion/5 px-4 py-2.5 text-xs text-vermilion">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-alabaster uppercase transition-colors hover:bg-vermilion disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" />
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
