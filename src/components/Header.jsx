import { useState } from 'react'
import './Header.css'

const LINKS = ['Home', 'Studio', 'Services', 'Contact', 'FAQs']

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="wrap header__inner">
        <a href="#top" className="header__logo">Elementum</a>

        <nav className="header__nav" aria-label="Primary">
          {LINKS.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>
          ))}
        </nav>

        <button
          className={`header__toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav className="header__mobile-nav" aria-label="Mobile">
          {LINKS.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
