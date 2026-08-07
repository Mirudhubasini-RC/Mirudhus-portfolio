import type { ReactNode } from 'react'

/** Renders `**important**` accents and `[label](url)` links. */
export function accentText(input: string): ReactNode[] {
  const parts = input.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)

  return parts.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      const [, label, href] = linkMatch
      return (
        <a
          key={i}
          className="text-accent text-accent--link"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>
      )
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <span key={i} className="text-accent">
          {part.slice(2, -2)}
        </span>
      )
    }

    return part
  })
}
