import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const menuHighlights = [
  {
    id: 1,
    name: 'Grilled Seekh Kabab',
    category: 'Starters',
    description: 'Tender minced beef blended with aromatic spices, charcoal-grilled to perfection.',
    price: 'Rs. 650',
    image: '/menu-dish-1.jpg',
    badge: 'Chef\'s Pick',
  },
  {
    id: 2,
    name: 'Royal Biryani',
    category: 'Main Course',
    description: 'Slow-cooked basmati rice layered with saffron-marinated lamb and caramelised onions.',
    price: 'Rs. 1,200',
    image: '/menu-dish-2.jpg',
    badge: 'Signature',
  },
  {
    id: 3,
    name: 'Creamy Chicken Tikka',
    category: 'Main Course',
    description: 'Yoghurt-marinated chicken tikka simmered in a velvety tomato-cream masala.',
    price: 'Rs. 950',
    image: '/menu-dish-1.jpg',
    badge: 'Bestseller',
  },
  {
    id: 4,
    name: 'Gajar Halwa Soufflé',
    category: 'Desserts',
    description: 'Classical carrot halwa reinterpreted as a warm soufflé with pistachio cream.',
    price: 'Rs. 480',
    image: '/menu-dish-2.jpg',
    badge: 'New',
  },
]

const reviews = [
  {
    name: 'Ahsan Raza',
    rating: 5,
    text: 'An extraordinary dining experience. The Royal Biryani was unlike anything I\'ve had — every grain fragrant, every bite memorable. The ambiance rivals the finest restaurants in Lahore.',
    date: 'April 2026',
    tag: 'Fine Dining',
  },
  {
    name: 'Sana Mirza',
    rating: 5,
    text: 'RFC truly lives up to its name. The service is impeccable, the presentation is art, and the flavours are deeply satisfying. We celebrated our anniversary here and it was perfect.',
    date: 'March 2026',
    tag: 'Anniversary Dinner',
  },
  {
    name: 'Usman Khalid',
    rating: 5,
    text: 'I have visited many premium restaurants, but RFC stands apart. Their attention to detail from decor to dessert is unmatched. The Seekh Kababs alone are worth the trip.',
    date: 'February 2026',
    tag: 'Business Lunch',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 1l1.545 3.13 3.455.502-2.5 2.436.59 3.44L7 8.885l-3.09 1.623.59-3.44L2 4.632l3.455-.502L7 1z"
            fill={i <= count ? 'var(--gold)' : 'rgba(201,168,76,0.2)'}
          />
        </svg>
      ))}
    </div>
  )
}

function OrnamentLine() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, margin: '20px 0' }}>
      <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, transparent, var(--gold-dark))' }} />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="3" y="3" width="6" height="6" stroke="var(--gold)" strokeWidth="0.8" transform="rotate(45 6 6)" />
      </svg>
      <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, var(--gold-dark), transparent)' }} />
    </div>
  )
}

export default function HomePage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="hero-bg"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '120px 24px 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative rings */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: '1px solid rgba(201,168,76,0.06)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 820,
          height: 820,
          borderRadius: '50%',
          border: '1px solid rgba(201,168,76,0.04)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', maxWidth: 760 }}>
          {/* Logo */}
          <div className="animate-fade-up" style={{ marginBottom: 32 }}>
            <img
              src="/rfc-logo.png"
              alt="RFC Royal Food Club Logo"
              style={{
                width: 120,
                height: 120,
                objectFit: 'contain',
                borderRadius: '50%',
                border: '2px solid rgba(201,168,76,0.3)',
                padding: 4,
                boxShadow: '0 0 40px rgba(201,168,76,0.12)',
              }}
            />
          </div>

          <div className="section-eyebrow animate-fade-up animate-delay-1" style={{ marginBottom: 16 }}>
            Est. in Excellence
          </div>

          <h1
            className="section-title animate-fade-up animate-delay-2"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: 8, fontWeight: 300 }}
          >
            RFC{' '}
            <em style={{ fontStyle: 'italic' }}>Royal</em>
          </h1>
          <h1
            className="section-title gradient-gold animate-fade-up animate-delay-2"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: 28, fontWeight: 300 }}
          >
            Food Club
          </h1>

          <OrnamentLine />

          <p
            className="animate-fade-up animate-delay-3"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.9rem',
              fontWeight: 300,
              lineHeight: 1.9,
              color: 'var(--text-muted)',
              maxWidth: 520,
              margin: '20px auto 44px',
              letterSpacing: '0.03em',
            }}
          >
            Where royal hospitality meets the art of fine cuisine.
            Every dish, a story. Every visit, a memory.
          </p>

          <div
            className="animate-fade-up animate-delay-4"
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <a href="/menu" className="btn-gold">Explore Menu</a>
            <a href="#contact" className="btn-outline-gold">Reserve a Table</a>
          </div>

          {/* Stats */}
          <div
            className="animate-fade-up animate-delay-5"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 1,
              marginTop: 72,
              background: 'var(--border-gold)',
            }}
          >
            {[
              { value: '12+', label: 'Years of Excellence' },
              { value: '200+', label: 'Menu Creations' },
              { value: '50K+', label: 'Happy Guests' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: 'var(--bg-dark)',
                  padding: '24px 16px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '2rem',
                    fontWeight: 500,
                    color: 'var(--gold)',
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.62rem', letterSpacing: '0.12em', color: 'var(--text-muted)', marginTop: 6, textTransform: 'uppercase', fontWeight: 600 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        style={{
          padding: '100px 24px',
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
        className="about-grid"
      >
        <div>
          <div className="section-eyebrow" style={{ marginBottom: 16 }}>Our Story</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginBottom: 24 }}>
            A Legacy of{' '}
            <em>Flavour &</em>
            <br />
            Royal Hospitality
          </h2>
          <OrnamentLine />
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '0.88rem', marginTop: 24, marginBottom: 24 }}>
            RFC Royal Food Club was founded on a singular vision — to bring together the grandeur of royal dining
            with the warmth of Pakistani hospitality. Our master chefs curate every recipe with meticulous care,
            drawing from centuries of culinary tradition while embracing modern artistry.
          </p>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '0.88rem', marginBottom: 36 }}>
            From intimate family dinners to grand celebrations, RFC offers an unparalleled experience where
            every detail is crafted to delight. Step into our world and discover why guests return, time after time.
          </p>
          <a href="/menu" className="btn-outline-gold">Discover Our Menu</a>
        </div>
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              inset: -16,
              border: '1px solid var(--border-gold)',
              pointerEvents: 'none',
            }}
          />
          <img
            src="/menu-dish-1.jpg"
            alt="RFC Signature Dish"
            style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -24,
              right: -24,
              background: 'var(--bg-dark)',
              border: '1px solid var(--border-gold)',
              padding: '20px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', color: 'var(--gold)', lineHeight: 1 }}>RFC</div>
            <div style={{ fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: 4 }}>Royal Food Club</div>
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>

      {/* ── MENU HIGHLIGHTS ── */}
      <section
        id="menu"
        style={{
          padding: '100px 24px',
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-gold)',
          borderBottom: '1px solid var(--border-gold)',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-eyebrow" style={{ marginBottom: 16 }}>Culinary Excellence</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: 0 }}>
              Our Signature <em>Dishes</em>
            </h2>
            <OrnamentLine />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: 480, margin: '0 auto', lineHeight: 1.9 }}>
              Handcrafted by our master chefs — a curated selection of RFC's most celebrated creations.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
            }}
          >
            {menuHighlights.map((dish) => (
              <div
                key={dish.id}
                className="card-hover"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-gold)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(8,8,10,0.7) 0%, transparent 60%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      background: 'var(--gold)',
                      color: 'var(--bg-dark)',
                      fontSize: '0.55rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      padding: '4px 10px',
                    }}
                  >
                    {dish.badge}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      left: 14,
                      fontSize: '0.6rem',
                      fontWeight: 600,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(201,168,76,0.8)',
                    }}
                  >
                    {dish.category}
                  </div>
                </div>
                <div style={{ padding: '20px 20px 24px' }}>
                  <h3
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.3rem',
                      fontWeight: 500,
                      color: 'var(--cream)',
                      margin: '0 0 8px',
                    }}
                  >
                    {dish.name}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.7, margin: '0 0 16px' }}>
                    {dish.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: 'var(--gold)', fontWeight: 600 }}>
                      {dish.price}
                    </span>
                    <a
                      href="/menu"
                      style={{
                        fontSize: '0.6rem',
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--gold)',
                        textDecoration: 'none',
                        opacity: 0.7,
                        transition: 'opacity 0.2s',
                      }}
                    >
                      View →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <a href="/menu" className="btn-gold">View Full Menu</a>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE STRIP ── */}
      <section
        style={{
          padding: '80px 24px',
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 2,
          background: 'var(--border-gold)',
        }}
      >
        {[
          { icon: '◈', title: 'Royal Ambiance', desc: 'Immerse yourself in regal décor and warm lighting crafted for unforgettable moments.' },
          { icon: '◇', title: 'Master Chefs', desc: 'Our culinary team brings decades of expertise from the finest kitchens across Pakistan.' },
          { icon: '◉', title: 'Private Dining', desc: 'Exclusive private rooms available for intimate celebrations and corporate events.' },
          { icon: '◎', title: 'Live Music', desc: 'Curated live performances on select evenings to elevate your dining journey.' },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              background: 'var(--bg-dark)',
              padding: '40px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ color: 'var(--gold)', fontSize: '1.4rem', marginBottom: 16 }}>{item.icon}</div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 500, color: 'var(--cream)', marginBottom: 12 }}>
              {item.title}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', lineHeight: 1.8 }}>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* ── REVIEWS ── */}
      <section
        id="reviews"
        style={{
          padding: '100px 24px',
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-gold)',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-eyebrow" style={{ marginBottom: 16 }}>Guest Voices</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: 0 }}>
              What Our <em>Guests Say</em>
            </h2>
            <OrnamentLine />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-gold)',
                  padding: '36px 32px',
                  position: 'relative',
                }}
              >
                {/* Large quote mark */}
                <div
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '5rem',
                    color: 'var(--gold)',
                    opacity: 0.12,
                    lineHeight: 0.8,
                    position: 'absolute',
                    top: 20,
                    left: 24,
                    fontWeight: 700,
                    pointerEvents: 'none',
                  }}
                >
                  "
                </div>
                <div style={{ position: 'relative' }}>
                  <Stars count={review.rating} />
                  <p style={{ color: 'var(--cream-dark)', fontSize: '0.88rem', lineHeight: 1.85, margin: '16px 0 24px', fontStyle: 'italic' }}>
                    "{review.text}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 600, color: 'var(--gold)' }}>
                        {review.name}
                      </div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginTop: 2 }}>
                        {review.date}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: '0.58rem',
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--gold)',
                        opacity: 0.7,
                        border: '1px solid var(--border-gold)',
                        padding: '4px 10px',
                      }}
                    >
                      {review.tag}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Rating summary */}
          <div
            style={{
              marginTop: 48,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-gold)',
              padding: '32px 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 48,
              flexWrap: 'wrap',
              textAlign: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3.5rem', color: 'var(--gold)', lineHeight: 1 }}>4.9</div>
              <Stars count={5} />
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: 6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Average Rating</div>
            </div>
            <div style={{ width: 1, height: 60, background: 'var(--border-gold)' }} className="rating-divider" />
            <div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3.5rem', color: 'var(--gold)', lineHeight: 1 }}>2,400+</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: 6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Verified Reviews</div>
            </div>
            <div style={{ width: 1, height: 60, background: 'var(--border-gold)' }} className="rating-divider" />
            <div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3.5rem', color: 'var(--gold)', lineHeight: 1 }}>97%</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: 6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Would Recommend</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        style={{
          padding: '100px 24px',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-eyebrow" style={{ marginBottom: 16 }}>Get In Touch</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: 0 }}>
            Reserve Your <em>Royal Experience</em>
          </h2>
          <OrnamentLine />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Contact info */}
          <div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 28,
                marginBottom: 40,
              }}
            >
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M2 4.5A2.5 2.5 0 014.5 2h1.34a1 1 0 01.98.8l.84 4.2a1 1 0 01-.28.97l-1.4 1.4a12 12 0 005.66 5.65l1.4-1.4a1 1 0 01.97-.27l4.2.84a1 1 0 01.8.97V15.5A2.5 2.5 0 0118 18C9.16 18 2 10.84 2 2" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  ),
                  label: 'Reservations & Enquiries',
                  value: '0300-4344777',
                  href: 'tel:03004344777',
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 2a6 6 0 016 6c0 4-6 10-6 10S4 12 4 8a6 6 0 016-6z" stroke="var(--gold)" strokeWidth="1.2" />
                      <circle cx="10" cy="8" r="2" stroke="var(--gold)" strokeWidth="1.2" />
                    </svg>
                  ),
                  label: 'Location',
                  value: 'RFC Royal Food Club, Main Boulevard, Lahore',
                  href: '#',
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="7" stroke="var(--gold)" strokeWidth="1.2" />
                      <path d="M10 6v4l2.5 2.5" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  ),
                  label: 'Hours',
                  value: 'Daily: 12:00 PM – 12:00 AM',
                  href: '#',
                },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 4 }}>
                      {item.label}
                    </div>
                    <a
                      href={item.href}
                      style={{ color: 'var(--cream)', fontSize: '0.95rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to action phone */}
            <a
              href="tel:03004344777"
              className="btn-gold"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
            >
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <path d="M2 4.5A2.5 2.5 0 014.5 2h1.34a1 1 0 01.98.8l.84 4.2a1 1 0 01-.28.97l-1.4 1.4a12 12 0 005.66 5.65l1.4-1.4a1 1 0 01.97-.27l4.2.84a1 1 0 01.8.97V15.5A2.5 2.5 0 0118 18C9.16 18 2 10.84 2 2" fill="#08080a" />
              </svg>
              Call 0300-4344777
            </a>
          </div>

          {/* Reservation form */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-gold)',
              padding: '40px',
            }}
          >
            <h3
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.6rem',
                fontWeight: 400,
                color: 'var(--cream)',
                marginBottom: 28,
              }}
            >
              Make a Reservation
            </h3>
            <form
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              onSubmit={(e) => {
                e.preventDefault()
                alert('Thank you for your reservation request! We will confirm by phone shortly.')
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Full Name
                  </label>
                  <input className="input-luxury" type="text" placeholder="Your name" required />
                </div>
                <div>
                  <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Phone
                  </label>
                  <input className="input-luxury" type="tel" placeholder="03XX-XXXXXXX" required />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Date
                  </label>
                  <input className="input-luxury" type="date" required />
                </div>
                <div>
                  <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Guests
                  </label>
                  <select className="input-luxury" style={{ cursor: 'pointer' }} required>
                    <option value="">Select</option>
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n===1?'Guest':'Guests'}</option>)}
                    <option value="9+">9+ Guests</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                  Special Requests
                </label>
                <textarea
                  className="input-luxury"
                  placeholder="Any dietary requirements or special occasions..."
                  rows={3}
                  style={{ resize: 'vertical', fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>
              <button type="submit" className="btn-gold" style={{ marginTop: 8 }}>
                Confirm Reservation
              </button>
            </form>
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .rating-divider { display: none; }
          }
        `}</style>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-gold)',
          padding: '48px 24px',
          textAlign: 'center',
        }}
      >
        <img
          src="/rfc-logo.png"
          alt="RFC"
          style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: '50%', marginBottom: 16, opacity: 0.8 }}
        />
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: 'var(--gold)', marginBottom: 4 }}>
          RFC Royal Food Club
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 20 }}>
          Fine Dining & Royal Hospitality
        </div>
        <OrnamentLine />
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 16 }}>
          © 2026 RFC Royal Food Club. All rights reserved. &nbsp;|&nbsp; 0300-4344777
        </div>
      </footer>
    </div>
  )
}
