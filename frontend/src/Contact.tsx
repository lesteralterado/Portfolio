import { useState, type FormEvent } from 'react'
import { contact } from './content'

type State = 'idle' | 'sending' | 'sent' | 'failed'

export default function Contact() {
  const [state, setState] = useState<State>('idle')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    try {
      const res = await fetch(contact.form, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setState('sent')
    } catch {
      setState('failed')
    }
  }
  return (
    <section id="contact" className="contact">
      <div className="wrap two">
        <div>
          <h2>Tell me what slows you down.</h2>
          <p className="lead">Describe it in your own words. You don't need to know the technical terms.</p>
          <p className="direct"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:${contact.phone.replace(/ /g, '')}`}>{contact.phone}</a></p>
        </div>
        <form onSubmit={submit}>
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
          <label className="full">What do you need?
            <select name="need" defaultValue="Booking system">
              {['Booking system', 'Business website', 'Mobile app', 'SMS alerts', 'A developer for my team', 'Something else'].map(o => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="full">What should it fix?<textarea name="message" rows={4} required maxLength={3000} /></label>
          <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn mango" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status" className="full">
            {state === 'sent' && 'Message sent. Thank you!'}
            {state === 'failed' && <>That didn't send. Please email me at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>}
          </p>
        </form>
      </div>
    </section>
  )
}
