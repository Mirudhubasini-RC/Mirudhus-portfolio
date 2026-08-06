import { motion } from 'framer-motion'
import { experience } from '../data/content'
import './Experience.css'

export function Experience() {
  return (
    <section className="experience" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow">Path so far</p>
        <h2 className="experience__title">Experience</h2>

        <article className="experience__card">
          <div className="experience__glow" aria-hidden />
          <p className="experience__period">
            {experience.period} · {experience.type}
          </p>
          <h3>
            {experience.title}
            <span> @ {experience.company}</span>
          </h3>
          <p>
            Fully built the{' '}
            <a href="https://www.trydatawise.com/" target="_blank" rel="noreferrer">
              Datawise
            </a>{' '}
            marketing site and product app — lineage, dashboards, billing,
            connectors — plus the APIs and workflows behind them.
          </p>
          <a href="#worlds" className="experience__link">
            Open the Datawise world →
          </a>
        </article>
      </motion.div>
    </section>
  )
}
