# Bubble N Tea Asian Cafe

Marketing website for **Bubble N Tea Asian Cafe** — a small bubble-tea and Asian-fusion cafe in Salt Lake, Kolkata. Custom-designed, illustrated, and built to match the brand's *"autumn evening in an Asian cafe"* mood: warm ambers, deep mocha, lantern glow, hand-drawn SVG art.

## Stack

- **React 18** + **Vite** (dev server, HMR, build)
- **React Router 6** for routing
- **Framer Motion** for page transitions and scroll-triggered animations
- **Lucide React** for icons
- **Plain CSS** with design tokens via CSS variables (no Tailwind, no CSS-in-JS)
- **Google Fonts**: Fraunces (display serif), Inter (body), Caveat (script accents)

## Getting started

```bash
# Install
npm install

# Run the dev server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

Dev server binds to `http://localhost:5174/`. Because `host: true` is set in `vite.config.js`, it also exposes on your LAN — Vite prints a `Network: http://<your-lan-ip>:5174/` URL that you can open on a phone connected to the same Wi-Fi.

## Project structure

```
src/
├── main.jsx                      Entry — React root, Router provider
├── App.jsx                       Routes + <AnimatePresence> page transitions
├── data/
│   └── menu.js                   Full 200+ item menu, structured by group → category → item
├── styles/
│   └── global.css                Design tokens, reset, buttons, forms, shared utilities
├── pages/                        Thin composers — each page just imports and stacks its sections
│   ├── Home.jsx
│   ├── Menu.jsx                  Holds filter state (search / veg / bestseller / active category)
│   ├── About.jsx
│   └── Contact.jsx               Holds reservation form state
│                                 (paired with Contact.css for the 2-column layout only)
└── components/
    ├── Logo.jsx                  Shared brand mark (accepts light={boolean})
    ├── Navbar.jsx + .css         Fixed header; switches to light contents on dark heroes
    ├── Footer.jsx + .css
    ├── PageTransition.jsx        motion.div wrapper with initial/animate/exit
    │
    ├── Home/                     Home page sections
    │   ├── HeroSection.jsx        SVG bubble-tea cup + steam + floating bubbles
    │   ├── Ribbon.jsx             Marquee word-strip
    │   ├── BestsellersSection.jsx 6-card grid with per-variant SVG illustrations
    │   ├── PhilosophySection.jsx  3-pillar dark section with Chinese characters
    │   ├── SignatureSection.jsx   Wanton bowl showcase
    │   ├── TestimonialsSection.jsx
    │   └── VisitSection.jsx       CTA card + hand-drawn Salt Lake map
    │
    ├── About/                    Story page sections (hero, quote, values, timeline, CTA)
    ├── Contact/                  Reservation form, info sidebar, map, thank-you view
    └── Menu/                     Hero, sticky filter bar, single-category list, item card
```

Every section is `Something.jsx` + `Something.css` co-located. Only styles that appear across pages (design tokens, `.btn`, `.section-head`, `.veg-mark`) live in `global.css`.

## Design system (in `src/styles/global.css`)

**Palette — autumn evening**

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#1A0F08` | Deep mocha — primary text, dark section bg |
| `--paper-warm` | `#FAF3E7` | Parchment — page bg, light text on dark |
| `--amber` | `#C2410C` | Persimmon — primary accent, CTAs, lantern fire |
| `--gold` | `#D4A574` | Late-afternoon sun — secondary accent |
| `--jade` | `#2D4A3E` | Deep matcha — Asian-food accents |

**Typography**

- Display serif: `Fraunces` (400–700, opsz)
- Body: `Inter` (300–700)
- Handwritten accents: `Caveat`

Common utilities:
- `.container` / `.container--narrow` — page width wrapper
- `.eyebrow` — small uppercase overline
- `.script` — Caveat handwritten accent
- `.lead` — larger body copy
- `.btn` / `.btn--primary` / `.btn--amber` / `.btn--ghost` — button variants
- `.veg-mark--veg` / `.veg-mark--nonveg` — the India-standard veg indicator

## Notable UX / architectural choices

- **Menu page = single-category view.** Clicking a category tab swaps in the new items with a framer-motion `AnimatePresence` fade-down-out / fade-up-in. No long scroll list.
- **Route-aware navbar.** `Navbar` reads `pathname` — on any non-Home route it flips to light contents while sitting on that page's dark hero, then swaps back to cream-on-cream when the user scrolls past 30px.
- **Reservation form is orchestrated by the page.** `Contact.jsx` owns the form state; `ReservationForm`, `ContactInfo`, and `ReservationThanks` are pure presentational children.
- **Every food illustration is original SVG.** No stock photography, no hosted assets. Cups, wanton bowls, ramen, corn dogs, chicken wings, and Salt Lake maps are all inline `<svg>` inside their section components.
- **Performance-tuned.** No `mix-blend-mode`, no animated `filter: blur()`, no `backdrop-filter` on scroll-adjacent elements, throttled scroll listeners via `requestAnimationFrame`.

## Routes

| Path | Page | Notes |
| --- | --- | --- |
| `/` | Home | Hero, bestsellers, philosophy, signature, testimonials, visit |
| `/menu` | Menu | Search + filter + category-swap menu browser |
| `/story` | About | Founders' quote, values, timeline |
| `/visit` | Contact | Reservation form + address / map |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on port 5174 (also exposes LAN URL) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the built `dist/` for a local sanity check |

## LAN / phone testing

Vite prints something like:

```
  ➜  Local:   http://localhost:5174/
  ➜  Network: http://192.168.29.108:5174/
```

Open the **Network** URL on a phone connected to the same Wi-Fi. If it doesn't connect:

- Confirm the Wi-Fi profile is set to **Private** in Windows.
- Allow inbound on the port once (admin PowerShell): `New-NetFirewallRule -DisplayName "Vite Dev 5174" -Direction Inbound -LocalPort 5174 -Protocol TCP -Action Allow`
- Turn off any active VPN — LAN traffic can get tunneled and the phone won't be able to reach the laptop.

## Deploy

Static build — anything that serves a folder works. For SPAs, either:

- Vercel / Netlify: point at the repo, framework preset "Vite". No config needed.
- Or drop the `dist/` folder onto any static host (Cloudflare Pages, GitHub Pages, S3 + CloudFront, Nginx).

If deploying to a static host that doesn't do SPA fallback automatically, add a rewrite rule so `/*` serves `/index.html` — otherwise deep links like `/menu` will 404.

## Credits

Design & build: custom (no template). Real photography for the cafe should be dropped into hero and category slots before public launch — placeholders are currently SVG illustrations.
