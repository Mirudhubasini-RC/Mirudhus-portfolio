import { motion } from 'framer-motion'
import { contact } from '../data/content'
import './Contact.css'

export function Contact() {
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
          Open to roles, collabs, and fun experiments. Reach me at{' '}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>

        <div className="contact__links">
          <a className="contact__cta" href={`mailto:${contact.email}`}>
            Email me
          </a>
          <a href={contact.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  )
}
