import { motion } from 'framer-motion'
import avatar from '../assets/Avatar3.png'
import { contact } from '../data/content'
import { Logo } from './Logo'
import './Hero.css'

type Props = {
  onEnter: () => void
}

export function Hero({ onEnter }: Props) {
  return (
    <header className="hero" id="top">
      <div className="hero__top">
        <a className="hero__brand" href="#top">
          <Logo size={32} />
          <span className="hero__brand-text">Mirudhu.dev</span>
        </a>
        <div className="hero__top-meta">
          <span className="hero__availability">
            <span className="hero__availability-dot" aria-hidden />
            Open to work
          </span>
          <a
            className="hero__top-link"
            href={contact.resume}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <a className="hero__top-link" href="#contact">
            Say hi
          </a>
        </div>
      </div>

      <div className="hero__layout">
        <div className="hero__copy">
          <motion.p
            className="hero__kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Web Developer · Frontend &amp; product
          </motion.p>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            Mirudhubasini
          </motion.h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            I build{' '}
            <span className="text-accent">web experiences</span> with{' '}
            <span className="text-accent">React &amp; TypeScript</span>. I also ship
            the software behind them:{' '}
            <span className="text-accent">APIs</span>, data workflows, and product
            features end to end.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            <button type="button" className="btn-primary" onClick={onEnter}>
              See my work
            </button>
            <a
              className="btn-ghost"
              href={contact.resume}
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
            <a className="btn-ghost" href="#contact">
              Say hi
            </a>
          </motion.div>

          <motion.div
            className="hero__hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            scroll · pick a world · play
          </motion.div>
        </div>

        <div className="hero__stage">
          <motion.div
            className="hero__avatar-wrap"
            initial={{ x: '55%', opacity: 0, rotate: 4 }}
            animate={{ x: '-6%', opacity: 1, rotate: -7 }}
            transition={{
              duration: 2.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.3,
            }}
          >
            <img
              className="hero__avatar"
              src={avatar}
              alt="Mirudhubasini RC, web developer"
              draggable={false}
            />
          </motion.div>
        </div>
      </div>
    </header>
  )
}
