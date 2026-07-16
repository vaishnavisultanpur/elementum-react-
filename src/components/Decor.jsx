// Small reusable decorative primitives shared across sections.

export function Blob({ className, color = 'var(--violet)' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill={color}
        d="M64.9,-15.9C74.9,3.6,71.6,29.6,57.1,47.7C42.7,65.9,17,76.2,-5.3,76.9C-27.7,77.7,-46.6,68.9,-58.2,52.3C-69.8,35.7,-74.1,11.2,-68.2,-9.6C-62.3,-30.5,-46.1,-47.7,-27.6,-56.4C-9,-65.1,11.9,-65.3,30.6,-57.9C49.2,-50.5,65.6,-35.4,64.9,-15.9Z"
        transform="translate(50 50)"
      />
    </svg>
  )
}

export function Squiggle({ className, color = 'var(--coral)', variant = 'a' }) {
  const paths = {
    a: 'M2 40 C 30 5, 60 5, 90 30 S 150 55, 198 15',
    b: 'M4 10 C 40 45, 70 45, 100 15 S 150 -5, 196 30',
    c: 'M2 10 C 20 40, 5 55, 20 70',
  }
  return (
    <svg
      className={className}
      viewBox="0 0 200 80"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={paths[variant]}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Underline({ className, color = '#e8b23d' }) {
  return (
    <svg className={className} viewBox="0 0 160 12" aria-hidden="true" focusable="false">
      <path
        d="M2 8 C 40 2, 120 2, 158 8"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Triangle({ className, color = 'var(--coral)' }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <polygon points="30,4 56,54 4,54" fill={color} />
    </svg>
  )
}

export function FlowLine({ className, color = '#ff6d6d' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 698"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <path
        d="M10 520 C 300 680, 550 40, 820 160 S 1250 560, 1430 200"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
export function Sticker({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="42" fill="#f3b23e" />
      <rect x="18" y="30" width="64" height="18" fill="#e8542f" transform="rotate(-8 50 50)" opacity="0.9" />
      <rect x="22" y="54" width="56" height="14" fill="#2f2f2f" transform="rotate(5 50 50)" opacity="0.85" />
      <circle cx="66" cy="34" r="12" fill="#7ec78f" opacity="0.9" />
      <circle cx="30" cy="66" r="10" fill="#e85fa0" opacity="0.85" />
      <path d="M20 42 Q35 20 60 28" stroke="#2f7a3f" strokeWidth="3" fill="none" opacity="0.7" />
    </svg>
  )
}
