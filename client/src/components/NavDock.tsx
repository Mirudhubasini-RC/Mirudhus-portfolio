import './NavDock.css'

const links = [
  { href: '#top', label: 'Home' },
  { href: '#worlds', label: 'Worlds' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function NavDock() {
  return (
    <nav className="nav-dock" aria-label="Primary">
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
