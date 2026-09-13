import { useState } from 'react'

import github from '../assets/figma/github.png'
import python from '../assets/figma/python.png'
import react from '../assets/figma/react.png'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="topbar">
      <nav className="tech-stack" aria-label="Technologies">
        <img src={python} alt="Python" />
        <img src={react} alt="React" />
        <img src={github} alt="GitHub" />
      </nav>

      <div className="nav-menu">
        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-icon" aria-hidden="true">☰</span>
        </button>

        <nav
          className={`main-nav${isMenuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a href="?view=about#about-page" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="?view=projects#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a href="?view=blog#blog-page" onClick={() => setIsMenuOpen(false)}>About Me</a>
        </nav>
      </div>
    </header>
  )
}
