import { motion } from 'framer-motion'
import avatar from '../assets/Avatar3.png'
import './Hero.css'

type Props = {
  onEnter: () => void
}

export function Hero({ onEnter }: Props) {
  return (
    <header className="hero" id="top">
      <div className="hero__brand">
        <span className="hero__planet" aria-hidden />
        <span className="hero__brand-text">
          Mirudhubasini <em>v1.0</em>
        </span>
        <a className="hero__playground" href="#about">
          About this playground
        </a>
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
            I craft polished{' '}
            <span className="text-accent">web experiences</span> with{' '}
            <span className="text-accent">React &amp; TypeScript</span> — and I ship
            the software behind them too:{' '}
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
            initial={{ x: '78%', opacity: 0, rotate: 4, y: -18 }}
            animate={{
              x: ['78%', '42%', '42%', '-6%'],
              opacity: [0, 0.55, 0.55, 1],
              rotate: [4, 1, 1, -7],
              y: [-18, -22, -22, -28],
            }}
            transition={{
              duration: 5.2,
              times: [0, 0.38, 0.52, 1],
              ease: [
                [0.33, 0, 0.2, 1],
                'linear',
                [0.22, 1, 0.36, 1],
              ],
              delay: 0.5,
            }}
          >
            <img
              className="hero__avatar"
              src={avatar}
              alt="Mirudhubasini RC — Web developer crafting interfaces"
              draggable={false}
            />
          </motion.div>
        </div>
      </div>
    </header>
  )
}
