import { Link, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { location } = useRouterState()
  const path = location.pathname

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/#reviews', label: 'Reviews' },
    { to: '/#contact', label: 'Contact' },
  ]

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(8,8,10,0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(201,168,76,0.12)',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 24px',
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <img
            src="/rfc-logo.png"
            alt="RFC Royal Food Club"
            style={{ height: 44, width: 44, objectFit: 'contain', borderRadius: '50%' }}
          />
          <div>
            <div
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--gold)',
                lineHeight: 1,
                letterSpacing: '0.04em',
              }}
            >
              RFC
            </div>
            <div
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.55rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                lineHeight: 1,
                marginTop: 2,
              }}
            >
              Royal Food Club
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="hidden-mobile">
          {links.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className={`nav-link${path === link.to ? ' active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link to="/login" className="btn-outline-gold" style={{ padding: '10px 24px' }}>
            Sign In
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              display: 'none',
            }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {mobileOpen ? (
                <>
                  <line x1="3" y1="3" x2="19" y2="19" stroke="var(--gold)" strokeWidth="1.5" />
                  <line x1="19" y1="3" x2="3" y2="19" stroke="var(--gold)" strokeWidth="1.5" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="19" y2="6" stroke="var(--cream)" strokeWidth="1.5" />
                  <line x1="3" y1="11" x2="19" y2="11" stroke="var(--cream)" strokeWidth="1.5" />
                  <line x1="3" y1="16" x2="19" y2="16" stroke="var(--cream)" strokeWidth="1.5" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: 'var(--bg-surface)',
            borderTop: '1px solid var(--border-gold)',
            padding: '20px 24px 28px',
          }}
          className="mobile-menu"
        >
          {links.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className="nav-link"
              style={{ display: 'block', padding: '12px 0', fontSize: '0.8rem' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div style={{ marginTop: 16 }}>
            <Link to="/login" className="btn-gold" style={{ display: 'block', textAlign: 'center' }}>
              Sign In
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </header>
  )
}
