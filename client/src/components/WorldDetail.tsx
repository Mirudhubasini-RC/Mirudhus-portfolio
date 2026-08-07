import { AnimatePresence, motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import datawiseSitePreview from '../assets/datawise-site.png'
import tickertrendSitePreview from '../assets/tickertrend-site.png'
import type { World } from '../data/content'
import { accentText } from '../utils/accentText'
import './WorldDetail.css'

const previewImages: Record<string, string> = {
  'datawise-site': datawiseSitePreview,
  'tickertrend-site': tickertrendSitePreview,
}

type Props = {
  world: World | null
  onClose: () => void
}

export function WorldDetail({ world, onClose }: Props) {
  const previewSrc =
    world?.previewImage != null ? previewImages[world.previewImage] : undefined
  const hasPreview = Boolean(world?.url && previewSrc)

  return (
    <AnimatePresence>
      {world && (
        <motion.section
          key={world.id}
          className={`world-detail${hasPreview ? ' world-detail--split' : ''}`}
          id="story"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          style={
            {
              '--w-accent': world.accent,
              '--w-accent-end': world.accentEnd,
            } as CSSProperties
          }
        >
          <div className="world-detail__panel">
            <div className="world-detail__top">
              <p className="world-detail__role">{accentText(world.role)}</p>
              <button type="button" className="world-detail__close" onClick={onClose}>
                Close
              </button>
            </div>

            <div className="world-detail__body">
              <div className="world-detail__copy">
                <span className="world-detail__bookmark">
                  {world.bookmark.icon && <span aria-hidden>{world.bookmark.icon}</span>}
                  {world.bookmark.label}
                  {world.bookmark.detail ? ` · ${world.bookmark.detail}` : ''}
                </span>

                <h2 className="world-detail__title">{world.label}</h2>
                <p className="world-detail__tag">{accentText(world.tagline)}</p>
                <p className="world-detail__summary">{accentText(world.summary)}</p>

                <ul className="world-detail__list">
                  {world.highlights.map((h) => (
                    <li key={h}>{accentText(h)}</li>
                  ))}
                </ul>

                <div className="world-detail__stack">
                  {world.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>

                {world.url && !previewSrc && (
                  <a
                    className="world-detail__link"
                    href={world.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {world.urlLabel ?? 'Open project'} →
                  </a>
                )}
              </div>

              {hasPreview && previewSrc && (
                <aside className="world-detail__aside">
                  <a
                    className="site-preview"
                    href={world.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="site-preview__chrome" aria-hidden>
                      <span className="site-preview__dot" />
                      <span className="site-preview__dot" />
                      <span className="site-preview__dot" />
                      <span className="site-preview__url">
                        {world.urlLabel ?? world.url}
                      </span>
                    </div>
                    <div className="site-preview__frame">
                      <img
                        className="site-preview__img"
                        src={previewSrc}
                        alt={`${world.label} marketing website homepage`}
                        loading="lazy"
                      />
                    </div>
                    <div className="site-preview__meta">
                      <span className="site-preview__caption">
                        {world.previewCaption ?? 'Live site'}
                      </span>
                      <span className="site-preview__cta">Open →</span>
                    </div>
                  </a>
                </aside>
              )}
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
