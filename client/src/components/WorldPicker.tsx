import { motion, useReducedMotion } from 'framer-motion'
import type { CSSProperties } from 'react'
import botImg from '../assets/Bot.png'
import datawiseImg from '../assets/Datawise.png'
import midnaImg from '../assets/Midna.png'
import tickerTrendImg from '../assets/Ticker Trend.png'
import type { World, WorldId } from '../data/content'
import './WorldPicker.css'

const worldImages: Partial<Record<WorldId, string>> = {
  datawise: datawiseImg,
  midna: midnaImg,
  tickertrend: tickerTrendImg,
  support: botImg,
}

const artMotion: Record<
  WorldId,
  {
    idle: { y: number[]; rotate?: number[]; scale?: number[] }
    duration: number
  }
> = {
  datawise: {
    idle: { y: [0, -6, 0], rotate: [0, 1.2, 0] },
    duration: 4.2,
  },
  midna: {
    idle: { y: [0, -9, 0], rotate: [0, -1.5, 0] },
    duration: 3.8,
  },
  tickertrend: {
    idle: { y: [0, -5, 0], rotate: [0, -1.5, 0], scale: [1, 1.02, 1] },
    duration: 3.6,
  },
  support: {
    idle: { y: [0, -12, 0], scale: [1, 1.045, 1] },
    duration: 3.2,
  },
}

type Props = {
  worlds: World[]
  activeId: WorldId | null
  onSelect: (id: WorldId) => void
}

function WorldCard({
  world,
  active,
  onSelect,
  index,
}: {
  world: World
  active: boolean
  onSelect: (id: WorldId) => void
  index: number
}) {
  const reduceMotion = useReducedMotion()
  const art = worldImages[world.id]
  const motionCfg = artMotion[world.id]

  return (
    <article
      className={`world-card world-card--${(index % 4) + 1} world-card--${world.id} ${active ? 'is-active' : ''}`}
      style={
        {
          '--w-accent': world.accent,
          '--w-accent-end': world.accentEnd,
        } as CSSProperties
      }
    >
      <div className="world-card__puddle" aria-hidden />

      <span
        className={`world-card__bookmark${world.bookmark.detail ? ' world-card__bookmark--tall' : ''}`}
        title={
          world.bookmark.detail
            ? `${world.bookmark.label} · ${world.bookmark.detail}`
            : world.bookmark.label
        }
      >
        {world.bookmark.icon && (
          <span className="world-card__bookmark-icon" aria-hidden>
            {world.bookmark.icon}
          </span>
        )}
        <span className="world-card__bookmark-label">{world.bookmark.label}</span>
        {world.bookmark.detail && (
          <span className="world-card__bookmark-detail">{world.bookmark.detail}</span>
        )}
      </span>

      <div className="world-card__inner">
        <div className="world-card__visual">
          <button
            type="button"
            className="world-card__art-btn"
            onClick={() => onSelect(world.id)}
            aria-label={`Enter ${world.label} world`}
          >
            <motion.div
              className="world-card__art-wrap"
              animate={
                reduceMotion
                  ? undefined
                  : active
                    ? { y: -6, scale: 1.06, rotate: 0 }
                    : motionCfg.idle
              }
              transition={
                active || reduceMotion
                  ? { type: 'spring', stiffness: 220, damping: 18 }
                  : {
                      duration: motionCfg.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.35,
                    }
              }
            >
              {art && (
                <img
                  className="world-card__art"
                  src={art}
                  alt=""
                  draggable={false}
                />
              )}
            </motion.div>
            <span className="world-card__spark world-card__spark--a" aria-hidden />
            <span className="world-card__spark world-card__spark--b" aria-hidden />
          </button>
        </div>

        <div className="world-card__body">
          <h3>{world.label}</h3>
          <p>{world.blurb}</p>
          <button type="button" className="world-card__cta" onClick={() => onSelect(world.id)}>
            Enter world
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export function WorldPicker({ worlds, activeId, onSelect }: Props) {
  return (
    <section className="world-picker" id="worlds">
      <div className="world-picker__head">
        <h2 className="world-picker__title">
          <span className="world-picker__spark" aria-hidden>
            ✦
          </span>
          Pick a world
          <span className="world-picker__spark" aria-hidden>
            ✦
          </span>
        </h2>
        <p className="world-picker__sub">
          Four worlds. Different sides of what I build. Pick one to dig in.
        </p>
      </div>

      <div className="world-picker__grid">
        {worlds.map((world, i) => (
          <WorldCard
            key={world.id}
            world={world}
            active={activeId === world.id}
            onSelect={onSelect}
            index={i}
          />
        ))}
      </div>

      <p className="world-picker__foot">Hover, click, explore.</p>
    </section>
  )
}
