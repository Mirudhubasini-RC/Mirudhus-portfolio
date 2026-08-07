import { useId } from 'react'
import './Logo.css'

export type LogoSize = 24 | 32 | 64 | 180

type Props = {
  size?: LogoSize
  className?: string
  /** Soft float + sparkle pulse. Default true. */
  animated?: boolean
  /** Accessible name when the logo stands alone. Omit when paired with brand text. */
  title?: string
}

export function Logo({
  size = 24,
  className = '',
  animated = true,
  title,
}: Props) {
  const uid = useId().replace(/:/g, '')
  const glowId = `logo-glow-${uid}`
  const orbId = `logo-orb-${uid}`
  const glassId = `logo-glass-${uid}`
  const sheenId = `logo-sheen-${uid}`
  const mFillId = `logo-m-${uid}`
  const decorative = !title

  return (
    <span
      className={[
        'logo',
        `logo--${size}`,
        animated ? 'logo--animated' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ width: size, height: size }}
      aria-hidden={decorative ? true : undefined}
    >
      <span className="logo__motion">
        <svg
          className="logo__svg"
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role={decorative ? 'presentation' : 'img'}
          aria-label={title}
        >
          {title ? <title>{title}</title> : null}
          <defs>
            <radialGradient
              id={glowId}
              cx="50%"
              cy="48%"
              r="50%"
              fx="42%"
              fy="38%"
            >
              <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#8F8CFF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#6C63FF" stopOpacity="0" />
            </radialGradient>

            <radialGradient
              id={orbId}
              cx="38%"
              cy="32%"
              r="68%"
              fx="34%"
              fy="28%"
            >
              <stop offset="0%" stopColor="#F2F0FF" />
              <stop offset="28%" stopColor="#B8B6FF" />
              <stop offset="62%" stopColor="#8F8CFF" />
              <stop offset="100%" stopColor="#6C63FF" />
            </radialGradient>

            <linearGradient
              id={glassId}
              x1="18"
              y1="12"
              x2="40"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <radialGradient id={sheenId} cx="50%" cy="70%" r="55%">
              <stop offset="0%" stopColor="#6C63FF" stopOpacity="0" />
              <stop offset="70%" stopColor="#4F46E5" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#2E2A8A" stopOpacity="0.22" />
            </radialGradient>

            <linearGradient
              id={mFillId}
              x1="22"
              y1="18"
              x2="42"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.78" />
            </linearGradient>
          </defs>

          <circle cx="30" cy="34" r="28" fill={`url(#${glowId})`} />
          <circle cx="30" cy="34" r="20.5" fill={`url(#${orbId})`} />
          <circle cx="30" cy="34" r="20.5" fill={`url(#${sheenId})`} />
          <ellipse
            cx="23"
            cy="25"
            rx="10"
            ry="6.8"
            fill={`url(#${glassId})`}
          />
          <path
            d="M21.5 44.5V25.5L30 38L38.5 25.5V44.5"
            stroke={`url(#${mFillId})`}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Degree-style star mark (superscript) */}
          <g className="logo__sparkle" transform="translate(50.5 11)">
            <path
              d="M0-4.4C0.7-1.85 1.85-0.7 4.4 0C1.85 0.7 0.7 1.85 0 4.4C-0.7 1.85-1.85 0.7-4.4 0C-1.85-0.7-0.7-1.85 0-4.4Z"
              fill="#8F8CFF"
            />
            <path
              d="M0-2.6C0.4-1.1 1.1-0.4 2.6 0C1.1 0.4 0.4 1.1 0 2.6C-0.4 1.1-1.1 0.4-2.6 0C-1.1-0.4-0.4-1.1 0-2.6Z"
              fill="#FFFFFF"
              fillOpacity="0.95"
            />
          </g>
        </svg>
      </span>
    </span>
  )
}
