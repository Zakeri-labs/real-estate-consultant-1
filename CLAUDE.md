# Project: Mahmood Haghzadeh — Dubai Real Estate Consultant

A multilingual (EN / FA / AR) single-page marketing site for a Dubai real estate consultant. Built with TanStack Start (SSR) + React 19, deployed on Cloudflare Workers via the Lovable platform.

## Commands

```bash
bun run dev       # dev server (Vite)
bun run build     # production build
bun run lint      # ESLint
bun run format    # Prettier
npx tsc --noEmit  # type-check (one pre-existing error in Hero.tsx — ignore)
```

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | TanStack Start (SSR) + TanStack Router (file-based) |
| UI | React 19 + Tailwind CSS v4 + shadcn/ui (Radix) |
| Animation | GSAP 3 (ScrollTrigger in Process), canvas (InteractiveBackground) |
| i18n | Custom context — EN/FA/AR JSON files in `src/i18n/` |
| Deployment | Cloudflare Workers — config in `wrangler.jsonc` |
| Build | Vite 7 via `@lovable.dev/vite-tanstack-config` |

> **Do NOT add** `tanstackStart`, `viteReact`, `tailwindcss`, `tsConfigPaths`, or `cloudflare` plugins to `vite.config.ts` — they're already included by the Lovable config and duplicates break the build.

## Directory Structure

```
src/
  assets/          # All images (JPG/PNG) — see Image Rules below
  components/
    home/          # One component per homepage section (Hero, Trust, Problem, …)
    layout/        # Header, Footer, MobileBottomNav, StickyWhatsApp, LanguageSwitcher
    shared/        # Reusable: InteractiveBackground, Reveal, SectionHeading, StatCounter
    ui/            # shadcn/ui primitives (accordion, button, dialog, …)
  data/            # Static data: site.ts, faqs.ts, projects.ts, services.ts, testimonials.ts
  i18n/            # en.json, fa.json, ar.json + context.tsx
  routes/          # TanStack file-based routes: index.tsx, about.tsx, contact.tsx, …
  styles.css       # Global CSS + Tailwind theme tokens
  server.ts        # SSR error wrapper (entry for Cloudflare)
public/
  favicon.png
  video/intro.mp4  # Only loaded on user click (Trust section play button)
```

## Homepage Section Order (`src/routes/index.tsx`)

Hero → Trust → Problem → Services → Projects → Paths → Residency → Process → Testimonials → FAQ → FinalCTA

`InteractiveBackground` is rendered inside `<div className="relative z-10">` wrapping all sections below the Hero.

## Styling Conventions

- **Tailwind CSS v4** with custom tokens in `styles.css` under `@theme inline`
- Key CSS variables (usable as `var(--name)` or `bg-[var(--name)]`):
  - `--navy` — primary dark color
  - `--gold` — accent/brand color
  - `--sand` — background tint
  - `--gradient-gold`, `--gradient-luxury`, `--gradient-sand`
  - `--shadow-glass`, `--shadow-elevated`, `--shadow-gold`
- Utility classes defined in styles.css: `.glass-dark`, `.bg-gradient-gold`, `.bg-gradient-sand`, `.bg-gradient-luxury`, `.shadow-glass`, `.shadow-elevated`, `.shadow-gold`, `.animate-fade-up`, `.reveal`, `.reveal.in`, `.rtl-flip`
- RTL support: `rtl:` variants + `dir` set on `<html>` by i18n context

## i18n System

```tsx
import { useI18n } from "@/i18n/context";
const { t, lang, dir, setLang } = useI18n();
// t("hero.headline") — dot-path into en/fa/ar.json
// lang: "en" | "fa" | "ar"
// dir: "ltr" | "rtl"
// RTL languages: fa, ar
```

All copy lives in `src/i18n/en.json` (and fa/ar mirrors). Add new strings to all three files.

## Contact / Brand Data (`src/data/site.ts`)

```ts
SITE.whatsapp        // "971501870144"
SITE.whatsappNumber  // "+971 50 187 0144"
SITE.instagram       // "https://instagram.com/mahmudhaghzade"
SITE.email           // "contact@mahmoodhaghzadeh.com"
SITE.company         // "Grand Vision Real Estate LLC"
waLink(msg?)         // returns WhatsApp deep link
```

## Shared Components

- **`<Reveal>`** — wraps any element with an IntersectionObserver fade-in (CSS `.reveal → .reveal.in`). Props: `delay` (ms), `className`.
- **`<StatCounter>`** — animated number counter, triggered on scroll. Props: `to`, `suffix`, `duration`.
- **`<SectionHeading>`** — eyebrow + h2 + subtitle block.
- **`<InteractiveBackground>`** — canvas dot/line animation, `position: fixed; z-index: -1`. Viewport-sized (not page-sized). Max 60 dots. Visible through transparent sections.

## Image Rules

All images live in `src/assets/`. Always import them (not public URLs) so Vite handles them.

**Size targets** (enforced after perf audit):
| Usage | Max display width | Max file size |
|---|---|---|
| Full-screen hero/banner | 1920px | ~350KB JPEG |
| Section images (residency, portrait) | 1200px | ~350KB JPEG |
| Small card illustrations (220px display) | 440px | ~60KB JPEG |
| Logos | keep PNG | <100KB |

**Do not add new uncompressed images.** If adding new assets, compress with:
```bash
# Resize + recompress JPEG
sips -s format jpeg -s formatOptions 82 --resampleWidth 1200 input.jpg --out input.jpg

# PNG → JPEG (for images without transparency, displayed small)
sips -s format jpeg -s formatOptions 85 --resampleWidth 440 input.png --out input.jpg
```

**The 5 Problem-section card images** (`Buying.jpg`, `Legal.jpg`, `Poor.jpg`, `Weak.jpg`, `Wrong.jpg`) are JPEGs despite being named from former PNGs — keep as JPEG.

## Performance Notes

- All below-fold images must have `loading="lazy" decoding="async"`
- Hero image uses `loading="eager" fetchPriority="high"`
- `InteractiveBackground` canvas: do NOT increase `MAX_DIST_SQ` above 4900 (70px) or dot count above 60 — O(n²) line pass is the bottleneck
- GSAP ScrollTrigger is used only in `Process.tsx` (desktop only, skipped on mobile/reduced-motion)
- Video (`/video/intro.mp4`) loads only on user click — do not auto-load

## Routes

| File | Path |
|---|---|
| `routes/index.tsx` | `/` |
| `routes/about.tsx` | `/about` |
| `routes/contact.tsx` | `/contact` |
| `routes/projects.tsx` | `/projects` |
| `routes/services.tsx` | `/services` |
| `routes/blog.tsx` | `/blog` |

Each route exports a `Route` via `createFileRoute` with a `head()` for meta tags. The root layout (`__root.tsx`) wraps all routes with `I18nProvider`, `Header`, `Footer`, `StickyWhatsApp`, `MobileBottomNav`.
