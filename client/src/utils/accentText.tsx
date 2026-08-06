import type { ReactNode } from 'react'

/** Renders `**important**` segments with the accent gradient class. */
export function accentText(input: string): ReactNode[] {
  const parts = input.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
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
