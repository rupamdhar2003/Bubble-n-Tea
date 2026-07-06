import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/story', label: 'Our Story' },
  { to: '/visit', label: 'Visit' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let ticking = false
    let last = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const next = window.scrollY > 30
        if (next !== last) {
          last = next
          setScrolled(next)
        }
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  // Every page except Home opens with a dark hero. While the navbar is still
  // transparent (not scrolled), it needs light text/buttons to stay readable.
  const onDarkHero = !scrolled && pathname !== '/'

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${onDarkHero ? 'nav--on-dark' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Bubble N Tea — Home">
          <Logo size={42} light={onDarkHero} />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__cta">
          <Link to="/visit" className="btn btn--primary">Reserve a table</Link>
        </div>

        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="nav__mobile" role="dialog" aria-modal="true">
          <div className="nav__mobile-links">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav__mobile-link ${isActive ? 'is-active' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/visit" className="btn btn--amber btn--lg" style={{ marginTop: '1rem' }}>
              Reserve a table
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
