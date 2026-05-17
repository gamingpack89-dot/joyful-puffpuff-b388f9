import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1400)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        paddingTop: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 24px',
        background: 'radial-gradient(ellipse at 40% 60%, rgba(201,168,76,0.06) 0%, transparent 60%), var(--bg-dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative rings */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 500, height: 500, borderRadius: '50%', border: '1px solid rgba(201,168,76,0.05)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, borderRadius: '50%', border: '1px solid rgba(201,168,76,0.04)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link to="/">
            <img
              src="/rfc-logo.png"
              alt="RFC"
              style={{
                width: 72,
                height: 72,
                objectFit: 'contain',
                borderRadius: '50%',
                border: '1px solid rgba(201,168,76,0.3)',
                padding: 4,
                marginBottom: 20,
                display: 'block',
                margin: '0 auto 20px',
              }}
            />
          </Link>
          <div className="section-eyebrow" style={{ marginBottom: 10 }}>Members Portal</div>
          <h1
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '2.4rem',
              fontWeight: 300,
              color: 'var(--cream)',
              margin: 0,
            }}
          >
            {mode === 'login' ? 'Welcome Back' : 'Join RFC'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 16 }}>
            <div style={{ width: 50, height: 1, background: 'linear-gradient(90deg, transparent, var(--gold-dark))' }} />
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <rect x="1" y="1" width="6" height="6" stroke="var(--gold)" strokeWidth="0.8" transform="rotate(45 4 4)" />
            </svg>
            <div style={{ width: 50, height: 1, background: 'linear-gradient(90deg, var(--gold-dark), transparent)' }} />
          </div>
        </div>

        {/* Card */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-gold)',
            padding: '40px 40px 36px',
            position: 'relative',
          }}
        >
          {/* Corner decorations */}
          <div style={{ position: 'absolute', top: 12, left: 12, width: 16, height: 16, borderTop: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)' }} />
          <div style={{ position: 'absolute', top: 12, right: 12, width: 16, height: 16, borderTop: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)' }} />
          <div style={{ position: 'absolute', bottom: 12, left: 12, width: 16, height: 16, borderBottom: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)' }} />
          <div style={{ position: 'absolute', bottom: 12, right: 12, width: 16, height: 16, borderBottom: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)' }} />

          {success ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ color: 'var(--gold)', fontSize: '2rem', marginBottom: 16 }}>◈</div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: 'var(--cream)', marginBottom: 12 }}>
                {mode === 'login' ? 'Welcome Back!' : 'Account Created!'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                {mode === 'login'
                  ? 'You have been signed in to your RFC membership account.'
                  : 'Your RFC membership account has been created. Welcome to the club.'}
              </p>
              <Link to="/" className="btn-gold" style={{ display: 'inline-block', marginTop: 24 }}>
                Return to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {mode === 'signup' && (
                <div>
                  <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Full Name
                  </label>
                  <input className="input-luxury" type="text" placeholder="Your full name" required />
                </div>
              )}

              <div>
                <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                  Email Address
                </label>
                <input className="input-luxury" type="email" placeholder="you@example.com" required />
              </div>

              <div>
                <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                  Password
                </label>
                <input className="input-luxury" type="password" placeholder="••••••••" required />
              </div>

              {mode === 'signup' && (
                <div>
                  <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Confirm Password
                  </label>
                  <input className="input-luxury" type="password" placeholder="••••••••" required />
                </div>
              )}

              {mode === 'login' && (
                <div style={{ textAlign: 'right', marginTop: -8 }}>
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.06em', fontFamily: 'Montserrat, sans-serif', padding: 0 }}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="btn-gold"
                style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, position: 'relative' }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg style={{ animation: 'spin 1s linear infinite' }} width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="#08080a" strokeWidth="2" strokeDasharray="20 10" />
                    </svg>
                    Processing...
                  </>
                ) : mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>

              {mode === 'signup' && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.68rem', textAlign: 'center', lineHeight: 1.7, margin: 0 }}>
                  By creating an account, you agree to RFC's Terms of Service and Privacy Policy.
                </p>
              )}
            </form>
          )}
        </div>

        {/* Toggle mode */}
        {!success && (
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {mode === 'login' ? (
              <>
                New to RFC?{' '}
                <button
                  onClick={() => setMode('signup')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', fontWeight: 600, fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', padding: 0 }}
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already a member?{' '}
                <button
                  onClick={() => setMode('login')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', fontWeight: 600, fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', padding: 0 }}
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        )}

        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  )
}
