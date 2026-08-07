import { useEffect, useState } from 'react'
import './NavDock.css'

const links = [
  { href: '#top', label: 'Home', id: 'top' },
  { href: '#worlds', label: 'Worlds', id: 'worlds' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#contact', label: 'Contact', id: 'contact' },
]

function sectionFromHash() {
  const hash = window.location.hash.replace('#', '')
  return hash || 'top'
}

export function NavDock() {
  const [active, setActive] = useState(sectionFromHash)

  useEffect(() => {
    const ids = links.map((l) => l.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    const onHash = () => setActive(sectionFromHash())
    window.addEventListener('hashchange', onHash)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  return (
    <nav className="nav-dock" aria-label="Primary">
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className={active === l.id ? 'is-active' : undefined}
              aria-current={active === l.id ? 'page' : undefined}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
