# AGENTS.md

This document describes the architecture, conventions, and key decisions for the RFC Royal Food Club website — intended for AI agents and developers in future sessions.

## Project Overview

A luxury hotel restaurant website for RFC Royal Food Club. The aesthetic is dark gold/black with Cormorant Garamond display type — all design decisions serve this premium, Art Deco-inspired brand direction.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Language | TypeScript 5.7 (strict mode) |
| Fonts | Cormorant Garamond + Montserrat (Google Fonts) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── components/
│   └── Navbar.tsx          # Fixed top navbar with RFC logo, nav links, mobile hamburger menu
├── routes/
│   ├── __root.tsx          # Root shell: Google Fonts, Navbar, meta tags, favicon
│   ├── index.tsx           # Home page: Hero, About, Menu highlights, Reviews, Contact/Reservation
│   ├── menu.tsx            # Full menu page with category filter tabs
│   └── login.tsx           # Login/signup members portal
├── styles.css              # Global CSS: design tokens, typography, animations, utility classes
public/
├── rfc-logo.png            # RFC logo (circular) — do not rename
├── menu-dish-1.jpg         # Food photo — used for menu items
└── menu-dish-2.jpg         # Food photo — used for menu items
```

## Design System

CSS custom properties defined in `src/styles.css`:

| Variable | Value | Usage |
|----------|-------|-------|
| `--gold` | `#c9a84c` | Primary accent |
| `--gold-light` | `#e2c97e` | Gradient highlights |
| `--gold-dark` | `#8f6f28` | Gradient shadows |
| `--cream` | `#f5efe6` | Body text |
| `--bg-dark` | `#08080a` | Page background |
| `--bg-surface` | `#111113` | Section backgrounds |
| `--bg-card` | `#17171a` | Card backgrounds |
| `--text-muted` | `#9a8f84` | Secondary text |
| `--border-gold` | `rgba(201,168,76,0.25)` | Borders |

**Key CSS utility classes** in `styles.css`:
- `.btn-gold` / `.btn-outline-gold` — primary CTA buttons
- `.input-luxury` — styled form inputs/selects
- `.nav-link` — navigation links with animated underline
- `.section-eyebrow` / `.section-title` — section headings
- `.card-hover` — card lift-on-hover effect
- `.category-pill` — menu filter tab buttons
- `.gradient-gold` — animated shimmer gold text
- `.noise` — subtle noise texture overlay on body

## Routing

TanStack Router file-based routing:

| File | Path | Description |
|------|------|-------------|
| `index.tsx` | `/` | Home page |
| `menu.tsx` | `/menu` | Full menu |
| `login.tsx` | `/login` | Members login/signup |

To add a new page, create `src/routes/your-page.tsx` with `createFileRoute('/your-page')`.

## Key Decisions

- **Inline styles + CSS utility classes**: Component layout uses inline styles for one-off positioning; reusable patterns (buttons, inputs) use CSS classes. This avoids Tailwind JIT conflicts with dynamic CSS variable values.
- **No auth backend**: The login form shows a success state client-side. For real auth, use the `tanstack-start-identity` skill to wire up Netlify Identity.
- **Menu data is static**: Menu items live in `src/routes/menu.tsx` and `src/routes/index.tsx`. To make the menu editable, migrate to Content Collections or Netlify Database.
- **Contact number**: `0300-4344777` — search for this string to update it everywhere.
- **Image assets**: The three files in `public/` (`rfc-logo.png`, `menu-dish-1.jpg`, `menu-dish-2.jpg`) are user-provided uploads. Do not rename or delete them.

## Conventions

- TypeScript strict mode — all components fully typed
- Import alias: `@/` maps to `src/`
- No emojis in UI — use SVG icons or CSS ornament characters
- Responsive breakpoint: `768px` (mobile)
- Realistic Pakistani names for review/testimonial data

## Development Commands

```bash
npm run dev    # dev server on :3000
npm run build  # production build
```
