import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../ui/Logo.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/about', label: 'About' },
]

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <motion.header
      className="navbar"
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container navbar-inner">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <NavLink to="/" className="nav-logo" aria-label="Cadenza home">
          <Logo />
        </NavLink>

        <nav className="navbar-links" aria-label="Main navigation">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">
              {({ isActive }) => (
                <>
                  <span>{l.label}</span>
                  {isActive && <motion.span layoutId="nav-underline" className="nav-underline" />}
                </>
              )}
            </NavLink>
          ))}
          <NavLink to="/studio" className="nav-cta">
            Studio
          </NavLink>
        </nav>

        <div className="nav-mobile-actions">
          <NavLink to="/studio" className="nav-cta nav-cta-compact">
            Studio
          </NavLink>
          <button
            type="button"
            className="nav-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={'hamburger' + (menuOpen ? ' is-open' : '')} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container mobile-drawer-inner">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className="mobile-link">
                  {l.label}
                </NavLink>
              ))}
              <NavLink to="/studio" className="mobile-link mobile-link-cta">
                Studio →
              </NavLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
