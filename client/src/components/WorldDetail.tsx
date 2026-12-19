import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type CSSProperties } from 'react'
import datawiseSitePreview from '../assets/datawise-site.png'
import midnaSitePreview from '../assets/midna-site.png'
import retailaskSitePreview from '../assets/retailask-site.png'
import tickertrendSitePreview from '../assets/tickertrend-site.png'
import type { World } from '../data/content'
import { accentText } from '../utils/accentText'
import './WorldDetail.css'

const previewImages: Record<string, string> = {
  'datawise-site': datawiseSitePreview,
  'midna-site': midnaSitePreview,
  'retailask-site': retailaskSitePreview,
  'tickertrend-site': tickertrendSitePreview,
}

type Props = {
  world: World | null
  onClose: () => void
}

function SitePreview({
  world,
  previewSrc,
  linked,
}: {
  world: World
  previewSrc: string
  linked: boolean
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen])

  const chrome = (
    <>
      <div className="site-preview__chrome" aria-hidden>
        <span className="site-preview__dot" />
        <span className="site-preview__dot" />
        <span className="site-preview__dot" />
        <span className="site-preview__url">
          {world.urlLabel ?? world.url ?? 'Preview'}
        </span>
      </div>
      <div className="site-preview__frame">
        <img
          className="site-preview__img"
          src={previewSrc}
          alt={`${world.label} app preview`}
          loading="lazy"
        />
      </div>
      <div className="site-preview__meta">
        <span className="site-preview__caption">
          {world.previewCaption ?? (linked ? 'Live site' : 'Preview')}
        </span>
        <span className="site-preview__cta">
          {linked ? 'Open →' : 'View full →'}
        </span>
      </div>
    </>
  )

  if (linked && world.url) {
    return (
      <a
        className="site-preview"
        href={world.url}
        target="_blank"
        rel="noreferrer"
      >
        {chrome}
      </a>
    )
  }

  return (
    <>
      <button
        type="button"
        className="site-preview site-preview--static"
        onClick={() => setLightboxOpen(true)}
        aria-label={`View full ${world.label} screenshot`}
      >
        {chrome}
      </button>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="preview-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${world.label} full screenshot`}
          >
            <button
              type="button"
              className="preview-lightbox__close"
              onClick={() => setLightboxOpen(false)}
            >
              Close
            </button>
            <motion.img
              className="preview-lightbox__img"
              src={previewSrc}
              alt={`${world.label} full screenshot`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function WorldDetail({ world, onClose }: Props) {
  const previewSrc =
    world?.previewImage != null ? previewImages[world.previewImage] : undefined
  const hasPreview = Boolean(previewSrc)

  return (
    <div id="story" className="world-detail-slot">
      <AnimatePresence mode="wait">
        {world && (
          <motion.section
            key={world.id}
            className={`world-detail${hasPreview ? ' world-detail--split' : ''}`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
                  <div className="world-detail__badges">
                    <span className="world-detail__bookmark">
                      {world.bookmark.icon && <span aria-hidden>{world.bookmark.icon}</span>}
                      {world.bookmark.label}
                      {world.bookmark.detail ? ` · ${world.bookmark.detail}` : ''}
                    </span>
                    {world.githubUrl && (
                      <a
                        className="world-detail__github"
                        href={world.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View on GitHub ↗
                      </a>
                    )}
                  </div>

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
                    <SitePreview
                      world={world}
                      previewSrc={previewSrc}
                      linked={Boolean(world.url)}
                    />
                  </aside>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
