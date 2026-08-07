import { motion } from 'framer-motion'
import { education, skills } from '../data/content'
import './About.css'

export function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about__inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
      >
        <p className="eyebrow">About</p>
        <h2 className="about__title">
          Meet <span className="text-accent">Mirudhubasini</span>
        </h2>
        <p className="about__bio">
          <span className="text-accent">Web developer</span> first. I design and
          build interfaces people enjoy using. When a product needs APIs, data
          work, or full-stack delivery, I do that too. I like when the UI and the
          system behind it feel like one piece.
        </p>

        <div className="about__grid">
          <div>
            <h3>Education</h3>
            <ul className="about__edu">
              {education.map((e) => (
                <li key={e.school}>
                  <strong>{e.school}</strong>
                  <span>
                    {e.degree} · {e.period}
                  </span>
                  <em>{e.gpa} CGPA</em>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Toolkit</h3>
            <div className="about__skills">
              {[...skills.languages, ...skills.frameworks, ...skills.databases, ...skills.tools].map(
                (s) => (
                  <span key={s}>{s}</span>
                ),
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
