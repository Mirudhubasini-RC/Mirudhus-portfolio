import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { contact } from '../data/content'
import './Contact.css'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    setStatus('sending')
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Something went wrong')
      }
      setStatus('ok')
      form.reset()
    } catch (err) {
      setStatus('err')
      setError(err instanceof Error ? err.message : 'Failed to send')
    }
  }

  return (
    <section className="contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow">Contact</p>
        <h2 className="contact__title">Let’s build something</h2>
        <p className="contact__lead">
          Open to roles, collabs, and fun experiments.{' '}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>

        <form className="contact__form" onSubmit={onSubmit}>
          <label>
            <span className="sr-only">Name</span>
            <input name="name" required placeholder="Your name" autoComplete="name" />
          </label>
          <label>
            <span className="sr-only">Email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="Email"
              autoComplete="email"
            />
          </label>
          <label className="contact__full">
            <span className="sr-only">Message</span>
            <textarea name="message" required rows={4} placeholder="What’s on your mind?" />
          </label>
          <button type="submit" className="btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>

        {status === 'ok' && <p className="contact__status is-ok">Got it — talk soon.</p>}
        {status === 'err' && <p className="contact__status is-err">{error}</p>}

        <div className="contact__links">
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
        </div>
      </motion.div>
    </section>
  )
}
