import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/menu')({
  component: MenuPage,
})

type Dish = {
  name: string
  description: string
  price: string
  image?: string
  badge?: string
  spicy?: boolean
  veg?: boolean
}

type Category = {
  id: string
  label: string
  icon: string
  dishes: Dish[]
}

const menu: Category[] = [
  {
    id: 'starters',
    label: 'Starters',
    icon: '◈',
    dishes: [
      { name: 'Grilled Seekh Kabab', description: 'Minced beef with aromatic spices, charcoal grilled, served with mint raita and naan.', price: 'Rs. 650', image: '/menu-dish-1.jpg', badge: "Chef's Pick", spicy: true },
      { name: 'Chicken Malai Boti', description: 'Tender chicken marinated in cream and mild spices, grill-kissed to a golden finish.', price: 'Rs. 720', image: '/menu-dish-2.jpg', badge: 'Bestseller' },
      { name: 'Crispy Prawn Tempura', description: 'Tiger prawns in a light Japanese-inspired batter, served with wasabi aioli.', price: 'Rs. 950', image: '/menu-dish-1.jpg' },
      { name: 'Shaami Kabab', description: 'Classic Pakistani lentil-meat patties fried to a crisp, served with tamarind chutney.', price: 'Rs. 580', image: '/menu-dish-2.jpg', spicy: true },
    ],
  },
  {
    id: 'mains',
    label: 'Main Course',
    icon: '◇',
    dishes: [
      { name: 'Royal Biryani', description: 'Slow-cooked saffron basmati with lamb, caramelised onions, and royal spice blend.', price: 'Rs. 1,200', image: '/menu-dish-2.jpg', badge: 'Signature', spicy: true },
      { name: 'Creamy Chicken Tikka Masala', description: 'Yoghurt-marinated chicken in a velvety tomato-cream masala with kashmiri chilli.', price: 'Rs. 950', image: '/menu-dish-1.jpg', badge: 'Bestseller', spicy: true },
      { name: 'Grilled Hammour Fillet', description: 'Fresh hammour fillet marinated in herbs and lemon, served with saffron rice.', price: 'Rs. 1,800', image: '/menu-dish-2.jpg' },
      { name: 'Lamb Nihari', description: 'Slow-braised lamb shank in rich nihari gravy, garnished with ginger and green chilli.', price: 'Rs. 1,350', image: '/menu-dish-1.jpg', badge: 'Weekend Special', spicy: true },
      { name: 'Paneer Makhani', description: 'Cottage cheese cubes simmered in a buttery tomato-fenugreek sauce.', price: 'Rs. 780', image: '/menu-dish-2.jpg', veg: true },
      { name: 'Beef Tenderloin Steak', description: 'Prime beef tenderloin grilled to order, with truffle butter and roasted vegetables.', price: 'Rs. 2,400', image: '/menu-dish-1.jpg', badge: 'Premium' },
    ],
  },
  {
    id: 'grills',
    label: 'Royal Grills',
    icon: '◉',
    dishes: [
      { name: 'Mixed Grill Platter', description: 'Seekh kabab, chicken tikka, boti, and malai boti — a royal feast for two.', price: 'Rs. 2,200', image: '/menu-dish-1.jpg', badge: 'For Two', spicy: true },
      { name: 'Reshmi Kabab', description: 'Silky smooth chicken kabab with cream cheese and cardamom, charcoal grilled.', price: 'Rs. 850', image: '/menu-dish-2.jpg' },
      { name: 'Lamb Chops', description: 'Marinated lamb chops grilled over open flame, served with mint yoghurt.', price: 'Rs. 1,600', image: '/menu-dish-1.jpg', badge: 'Chef\'s Pick' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    icon: '◎',
    dishes: [
      { name: 'Gajar Halwa Soufflé', description: 'Classical carrot halwa reinterpreted as a warm soufflé with pistachio cream.', price: 'Rs. 480', image: '/menu-dish-2.jpg', badge: 'New' },
      { name: 'Kunafa Royale', description: 'Crispy shredded pastry filled with clotted cream cheese, drenched in saffron syrup.', price: 'Rs. 520', image: '/menu-dish-1.jpg', badge: 'Bestseller' },
      { name: 'Gulab Jamun Trifle', description: 'Warm gulab jamun served over vanilla bean custard with rose-cardamom syrup.', price: 'Rs. 390', image: '/menu-dish-2.jpg' },
      { name: 'Mango Kulfi', description: 'Hand-churned mango kulfi with pistachio crumble and dried rose petals.', price: 'Rs. 350', image: '/menu-dish-1.jpg', veg: true },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    icon: '◆',
    dishes: [
      { name: 'Doodh Pati Chai', description: 'Traditional milk-brewed tea with cardamom and ginger.', price: 'Rs. 150', veg: true },
      { name: 'Kashmiri Pink Tea', description: 'Salted pink tea with crushed pistachios and cardamom cream froth.', price: 'Rs. 280', veg: true, badge: 'Signature' },
      { name: 'Royal Mango Lassi', description: 'Fresh Chaunsa mango blended with chilled yoghurt and a touch of saffron.', price: 'Rs. 320', veg: true },
      { name: 'Virgin Mojito', description: 'Fresh lime, mint, and ginger ale — a refreshing classic.', price: 'Rs. 350', veg: true },
      { name: 'Lemon Barley Water', description: 'House-made barley infusion with Meyer lemon and rock salt.', price: 'Rs. 220', veg: true },
    ],
  },
]

function OrnamentLine() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, margin: '20px 0' }}>
      <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, transparent, var(--gold-dark))' }} />
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <rect x="2" y="2" width="6" height="6" stroke="var(--gold)" strokeWidth="0.8" transform="rotate(45 5 5)" />
      </svg>
      <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, var(--gold-dark), transparent)' }} />
    </div>
  )
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('starters')

  const currentCategory = menu.find((c) => c.id === activeCategory)!

  return (
    <div style={{ minHeight: '100vh', paddingTop: 72 }}>
      {/* Hero banner */}
      <div
        style={{
          background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%), var(--bg-surface)',
          borderBottom: '1px solid var(--border-gold)',
          padding: '64px 24px 56px',
          textAlign: 'center',
        }}
      >
        <div className="section-eyebrow" style={{ marginBottom: 16 }}>Culinary Excellence</div>
        <h1 className="section-title" style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)', marginBottom: 0 }}>
          Our <em>Royal</em> Menu
        </h1>
        <OrnamentLine />
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: 440, margin: '0 auto', lineHeight: 1.9 }}>
          Each dish is crafted with premium ingredients and royal culinary tradition.
          For reservations call&nbsp;
          <a href="tel:03004344777" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>
            0300-4344777
          </a>
        </p>
      </div>

      {/* Category filter */}
      <div
        style={{
          background: 'var(--bg-dark)',
          borderBottom: '1px solid var(--border-gold)',
          position: 'sticky',
          top: 72,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          {menu.map((cat) => (
            <button
              key={cat.id}
              className={`category-pill${activeCategory === cat.id ? ' active' : ''}`}
              style={{ whiteSpace: 'nowrap', padding: '18px 24px' }}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span style={{ marginRight: 6, fontSize: '0.8rem' }}>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu items */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px 100px' }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>{currentCategory.icon}</span>
            <h2
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '2.4rem',
                fontWeight: 400,
                color: 'var(--cream)',
                margin: 0,
              }}
            >
              {currentCategory.label}
            </h2>
          </div>
          <div style={{ width: 80, height: 1, background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 24,
          }}
        >
          {currentCategory.dishes.map((dish, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-gold)',
                overflow: 'hidden',
              }}
            >
              {dish.image && (
                <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,10,0.5) 0%, transparent 50%)' }} />
                  <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 6 }}>
                    {dish.badge && (
                      <span style={{ background: 'var(--gold)', color: 'var(--bg-dark)', fontSize: '0.5rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px' }}>
                        {dish.badge}
                      </span>
                    )}
                    {dish.spicy && (
                      <span style={{ background: 'rgba(200,50,50,0.85)', color: '#fff', fontSize: '0.5rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px' }}>
                        Spicy
                      </span>
                    )}
                    {dish.veg && (
                      <span style={{ background: 'rgba(40,160,60,0.85)', color: '#fff', fontSize: '0.5rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px' }}>
                        Veg
                      </span>
                    )}
                  </div>
                </div>
              )}
              <div style={{ padding: '20px 20px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
                  <h3
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.25rem',
                      fontWeight: 500,
                      color: 'var(--cream)',
                      margin: 0,
                      lineHeight: 1.2,
                    }}
                  >
                    {dish.name}
                  </h3>
                  <span
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--gold)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {dish.price}
                  </span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', lineHeight: 1.75, margin: 0 }}>
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-gold)',
          padding: '60px 24px',
          textAlign: 'center',
        }}
      >
        <div className="section-eyebrow" style={{ marginBottom: 12 }}>Ready to Dine?</div>
        <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: 20 }}>
          Reserve Your Table Today
        </h2>
        <a
          href="tel:03004344777"
          className="btn-gold"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
        >
          Call 0300-4344777
        </a>
      </div>
    </div>
  )
}
