import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ activeId }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner container">
        <div className={`nav-pill ${menuOpen ? 'is-open' : ''}`}>
          <a className="brand" href="#home" aria-label="Aniq Ramzan home" onClick={closeMenu}>
            <span className="brand__mark" aria-hidden="true">
              AR
            </span>
            <span className="brand__name">Aniq Ramzan</span>
          </a>

          <nav id="primary-navigation" className="primary-nav" aria-label="Primary navigation">
            <ul className="primary-nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`primary-nav__link ${activeId === item.id ? 'is-active' : ''}`}
                    aria-current={activeId === item.id ? 'true' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-pill__actions">
            <a href="#contact" className="btn btn--primary nav-pill__cta" onClick={closeMenu}>
              Let&apos;s Talk
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}>
          <ul className="mobile-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-nav__link ${activeId === item.id ? 'is-active' : ''}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="btn btn--primary mobile-nav__cta" onClick={closeMenu}>
                Let&apos;s Talk
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
