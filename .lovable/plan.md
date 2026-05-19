
# Mahmood Haghzadeh — Dubai Real Estate Website

A premium, mobile-first, multilingual (EN/FA/AR) marketing site built on TanStack Start with cinematic visuals, glassmorphism accents, and conversion-focused CTAs throughout.

## Pages & Routes

- `/` — Home (12 sections, conversion-focused)
- `/services` — Detailed services with anchor sections (`#apartments`, `#villas`, `#off-plan`, `#ready`, `#commercial`, `#residency`) so home cards deep-link
- `/projects` — Filterable project listing (type, budget, purpose, developer, payment plan)
- `/blog` — SEO blog index with 6–10 starter articles
- `/about` — Mahmood bio, trust, video placeholder
- `/contact` — Form + WhatsApp + Instagram + Sheikh Zayed Rd location

Each route gets its own `head()` with localized title/description/OG tags.

## Internationalization

- Lightweight i18n via React context + JSON dictionaries in `src/i18n/{en,fa,ar}.json`
- Language switcher in header (EN / فا / ع)
- `dir="rtl"` toggled on `<html>` for FA/AR; persisted in `localStorage`
- Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`) so layouts/icons/gradients mirror automatically
- Fonts: **Amiri** + **Amiri Quran** (Arabic display), **IBM Plex Serif** (Latin display/serif), **Inter** (UI body fallback) — loaded via Google Fonts `<link>` in root `head()`

## Design System (`src/styles.css`)

Color tokens (oklch):
- `--background` soft off-white / deep navy in dark contexts
- `--primary` deep navy/charcoal
- `--accent-gold` warm champagne gold (#C9A961-ish)
- `--accent-sand` warm sand
- `--accent-emerald` subtle teal/emerald
- Gradients: `--gradient-luxury` (navy → gold), `--gradient-sand`
- Shadows: `--shadow-glass`, `--shadow-elevated`, `--shadow-gold-glow`
- Glassmorphism utility class

All component colors via semantic tokens — no raw hex in components.

## Global Components

- `Header` — transparent over hero, becomes solid + blur on scroll (desktop). Mobile: logo + name + subname + hamburger drawer with backdrop.
- `MobileBottomNav` — appears on scroll on mobile: Home / Services / Projects / Contact / WhatsApp
- `StickyWhatsApp` — floating FAB, all pages
- `LanguageSwitcher`
- `Footer` — nav, socials, WhatsApp, portrait, slogan
- `RevealOnScroll` wrapper (IntersectionObserver + tailwind animations)
- `InteractiveBackgroundPattern` — canvas-based mouse-reactive dot/line grid in brand colors, mounted on Home (excluded from Hero)
- `SectionHeading`, `GlassCard`, `LuxuryButton`, `StatCounter`

## Home Page Sections (in order)

1. **Hero** — full-bleed cinematic image, headline, sub, 2 CTAs, 4 trust stats. Text start-aligned (mirrors in RTL).
2. **Proof/Trust** — split: video placeholder + 4 animated counters in glass cards.
3. **Problem/Risk** — 5 icon cards on the "right property for the right buyer" message.
4. **Services** — 6 cards (3-col desktop / horizontal-scroll mobile), each with image + icon + "Learn More" (→ `/services#anchor`) + "Book Consultation". "See More Services" button.
5. **Featured Projects** — tabbed filter (Apartment/Villa/Off-Plan/Ready/Commercial/Luxury), project cards with image/location/developer/price/payment plan, WhatsApp CTA. "View All Projects" link.
6. **Investment Paths** — 6 budget/persona cards with "Find My Investment Path" CTA.
7. **Residency Through Property** — split image + 3 advisory cards. Soft language, no legal promises.
8. **Process** — radial glass gear hub (left) + 5 vertical steps (right), SVG curved connectors, scroll-driven gear rotation + active-step glow. Mobile: swipe carousel that rotates gear.
9. **Testimonials** — EN/FA/AR names, 3-col grid desktop / horizontal scroll mobile, photo + 5-star + comment.
10. **FAQ** — accordion (shadcn) with 8 questions; emits FAQPage JSON-LD.
11. **Final CTA** — compact banner with image + headline + WhatsApp CTA.
12. **Footer**.

## Conversion & Lead-Gen

- Primary CTA "Book a Consultation" → `/contact` form
- Secondary "Get Details on WhatsApp" → `https://wa.me/971501870144?text=...` with prefilled localized message
- Contact form: Name, WhatsApp, Language, Budget, Goal, Timeline, Message (zod-validated). Submission generates a WhatsApp deep-link with prefilled summary (no backend needed initially).

## SEO

- Per-route `head()`: localized title/description, OG, Twitter, canonical
- JSON-LD on root: `RealEstateAgent` (name, address Sheikh Zayed Rd, phone, sameAs Instagram)
- JSON-LD on Home: FAQPage
- JSON-LD on blog posts: Article
- Semantic HTML, single H1 per page, alt text on every image, `lang` + `dir` set on html

## Images

Unique generated images per section via `imagegen` (cinematic Dubai skyline, luxury interiors, villas, business district, lifestyle, residency). Saved to `src/assets/` and imported as ES modules. All `data-lov-image-placeholder` patterns replaced with real images before ship.

## Technical Notes

- Stack: TanStack Start (existing), React 19, Tailwind v4 (styles.css), shadcn/ui already installed
- Animation: Framer Motion (add via `bun add motion`) for scroll reveals, gear rotation, accordion micro-interactions
- Icons: lucide-react (already installed)
- New deps: `motion`
- File layout:
  ```
  src/
    components/
      layout/  (Header, Footer, MobileBottomNav, StickyWhatsApp, LanguageSwitcher)
      home/    (Hero, Trust, Problem, Services, Projects, InvestmentPaths, Residency, Process, Testimonials, FAQ, FinalCTA)
      shared/  (GlassCard, RevealOnScroll, StatCounter, InteractiveBackground, SectionHeading)
    i18n/      (context, dictionaries en.json, fa.json, ar.json)
    data/      (services.ts, projects.ts, testimonials.ts, faqs.ts, blog.ts)
    routes/    (__root, index, services, projects, blog, blog.$slug, about, contact)
    assets/    (generated images)
  ```

## Build Order

1. Design tokens + fonts + i18n scaffolding + RTL toggle
2. Generate hero + ~15 unique section images
3. Layout shell (Header, Footer, MobileBottomNav, StickyWhatsApp, root layout)
4. Home page sections top-to-bottom
5. Services, Projects, Blog, About, Contact pages
6. SEO `head()` per route + JSON-LD
7. Polish: scroll reveals, gear interaction, RTL audit, mobile QA

## Out of Scope (initial build)

- Backend / database (Lovable Cloud not enabled — contact form uses WhatsApp deep-link)
- Real CMS for blog (markdown/MDX-style data file with 6 sample posts)
- Real project inventory (editable sample data in `src/data/projects.ts`)

If you want a real backend (form submissions stored, blog CMS, project admin), I'll enable Lovable Cloud as a follow-up.
