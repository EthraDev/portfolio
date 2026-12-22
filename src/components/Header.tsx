import { useState } from 'react'
import '../styles/Header.css'
import logo from '../assets/figma/home-flower.png'

const links = [
  { label: 'Home', view: 'about', href: '?view=about' },
  { label: 'Projects', view: 'projects', href: '?view=projects#projects' },
  { label: 'About Me', view: 'blog', href: '?view=blog#blog-page' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const currentView = new URLSearchParams(window.location.search).get('view') ?? 'about'
  const activeView = links.some(({ view }) => view === currentView) ? currentView : 'about'

  return (
    <header
      className="portfolio-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsMenuOpen(false)
      }}
    >
      <div className="portfolio-header-inner">
        <a
          className="portfolio-brand"
          href="?view=about"
          aria-label="Théa Blachon — Accueil"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="portfolio-brand-logo">
            <img src={logo} alt="" width="1024" height="1024" />
          </span>
        </a>

        <button
          className="portfolio-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="portfolio-menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          className={`portfolio-nav${isMenuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {links.map(({ label, view, href }) => (
            <a
              key={view}
              href={href}
              aria-current={activeView === view ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="portfolio-nav-contact" href="#contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
