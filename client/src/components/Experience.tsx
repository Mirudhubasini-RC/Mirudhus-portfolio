import { motion } from 'framer-motion'
import { experience, type WorldId } from '../data/content'
import './Experience.css'

type Props = {
  onOpenWorld: (id: WorldId) => void
}

export function Experience({ onOpenWorld }: Props) {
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

        <div className="experience__list">
          {experience.map((job) => {
            const companyLabel = job.companyNote
              ? `${job.company} · ${job.companyNote}`
              : job.company

            return (
              <article key={job.company} className="experience__card">
                <div className="experience__glow" aria-hidden />
                <p className="experience__period">
                  {job.period} · {job.type}
                </p>
                <h3>
                  {job.title}
                  <span>
                    {' '}
                    @{' '}
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noreferrer">
                        {companyLabel}
                      </a>
                    ) : (
                      companyLabel
                    )}
                  </span>
                </h3>
                <p>{job.summary}</p>
                {job.worldId && job.linkLabel && (
                  <button
                    type="button"
                    className="experience__link"
                    onClick={() => {
                      if (job.worldId) onOpenWorld(job.worldId)
                    }}
                  >
                    {job.linkLabel}
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
