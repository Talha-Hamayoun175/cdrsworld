# CDRS Design System

Implementation of `docs/BRAND_GUIDELINES.md` for the Next.js site.

---

## Principles

1. Editorial humanitarian, not NGO template and not SaaS.
2. Photography and type do the emotional work; UI stays quiet.
3. Donate is always findable; not every section says Donate.
4. One spacing scale, one radius scale, few shadows.
5. Motion is optional; content is never trapped behind it.

---

## Colors

Semantic Tailwind names (do not use raw `blue-500` in product UI):

- `brand-primary` / `brand-primary-strong` / `brand-primary-soft`
- `brand-secondary` / `brand-secondary-deep`
- `brand-accent` / `brand-accent-strong` / `brand-accent-ink`
- `background` / `background-soft` / `surface` / `surface-muted`
- `text-primary` / `text-secondary` / `text-muted` / `text-inverse`
- `border` / `border-strong`
- `success` / `warning` / `error`

Full hex values: `docs/BRAND_GUIDELINES.md`.

---

## Typography

### Pairing

Chosen after the live brand (geometric sans wordmark + script hero + long humanitarian copy):

| Role | Family | Load |
| --- | --- | --- |
| Display / H1 | **Fraunces** | `next/font` (`fraunces`) |
| UI / body / buttons | **Plus Jakarta Sans** | `next/font` (`plusJakartaSans`) |

Fraunces is warm and editorial without imitating luxury fashion. Plus Jakarta Sans is highly readable for forms, nav, and long text, and sits comfortably next to the CDRS geometric logo. Do not load fonts from random CSS URLs.

### Scale

| Token | Size / line | Weight | Use |
| --- | --- | --- | --- |
| Display | clamp(2.75rem, 6vw, 4.5rem) / 1.05 | 560 | Hero only |
| H1 | clamp(2.25rem, 4vw, 3.5rem) / 1.1 | 560 | Page titles |
| H2 | clamp(1.75rem, 3vw, 2.5rem) / 1.15 | 500 | Section titles |
| H3 | 1.5rem / 1.25 | 600 Jakarta | Cards, substories |
| H4 | 1.25rem / 1.3 | 600 Jakarta | Small headings |
| Body | 1.125rem / 1.7 | 400 Jakarta | Long copy |
| Small | 0.9375rem / 1.6 | 400 | Secondary |
| Caption | 0.8125rem / 1.5 | 500 | Meta, dates |
| Eyebrow | 0.75rem / 1.4 | 700 | Tracking 0.16em, uppercase |
| Buttons | 0.9375rem / 1 | 700 | 0.04em tracking |

One H1 per page. Do not skip levels.

---

## Spacing

4px base. Use these values only:

4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160

Section vertical rhythm:

- Mobile: 64–80
- Desktop: 96–120
- Hero extra: 160 only when photography needs it

---

## Border radius

| Token | Value | Use |
| --- | --- | --- |
| `sm` | 4px | Inputs, chips |
| `md` | 8px | Buttons, small cards |
| `lg` | 12px | Project / story cards |
| `xl` | 16px | Page hero image frames |
| `2xl` | 24px | Rare large media wells |
| `full` | 9999px | Avatars, donate pill if used |

Do not mix 20px and 32px “squircles”. Cards are `lg`, not `2xl` bubbles.

---

## Shadows

| Token | Value | Use |
| --- | --- | --- |
| `shadow-sm` | `0 1px 2px rgba(26,35,48,0.06)` | Inputs |
| `shadow-md` | `0 8px 24px rgba(26,35,48,0.08)` | Elevated cards on hover |
| `shadow-lg` | `0 16px 40px rgba(26,35,48,0.12)` | Header compact / modal |

No colored glow shadows.

---

## Container

- Max width: **1280px**
- Gutter: 20px (≥320), 24px (≥768), 32px (≥1280)
- Full-bleed sections break out; inner content recenters to the container

---

## Breakpoints

320, 375, 390, 430, 768, 1024, 1280, 1440, 1920

Tailwind:

- `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1440

Design mobile first. Hero type, nav, donate, and stats are first-class at 320px.

---

## Grid

- 4 columns < 768
- 8 columns 768–1023
- 12 columns ≥ 1024
- Gutter 16 / 24

Asymmetric editorial splits: 7/5 or 5/7, not only 6/6.

---

## Buttons

Component: `Button` / `LinkButton`

Variants: `primary` (gold + accent-ink), `secondary` (blue fill, white text), `outline`, `ghost`, `dark` (gold on navy), `light` (white on photo)

Sizes: `sm` 36px, `md` 44px, `lg` 52px

Rules:

- Primary = Donate and equivalent conversion
- Secondary = Explore / Learn more
- Never style a one-off button in a section
- Loading uses a text + spinner, not a disabled color-only change

---

## Cards

Shared recipe:

- Radius `lg`
- Padding 20–24
- 1px `border`
- Optional `shadow-sm`, `shadow-md` on hover
- Image `aspect-[4/3]` or `aspect-[16/10]`, `object-cover`
- Hover: image scale 1 → 1.04 (200ms), arrow translate 4px
- No glass, no 24px radius, no dashboard chrome

Types: ProjectCard, ImpactCard, StoryCard, TeamCard, DocumentCard, DonationCard

---

## Motion

Library: `motion` (Motion for React). Central variants in `src/lib/motion.ts`.

| Variant | Behavior |
| --- | --- |
| `fadeIn` | opacity 0→1, 500ms |
| `fadeUp` | 16px up, 600ms |
| `fadeDown` | 12px down |
| `slideIn` | 24px from side |
| `scaleIn` | 0.98→1 |
| `staggerChildren` | 80ms |
| `imageReveal` | clip / opacity |
| `counterReveal` | count 1.2–1.8s once |

Hero: image 1.03→1, type fadeUp, CTAs stagger.

Respect `prefers-reduced-motion: reduce`: opacity only, counters jump to final value, no scale zoom.

Do not scroll-jack.

---

## Header

- Logo, primary nav, Donate
- Compact on scroll (height 80 → 64)
- Mobile: logo + Donate + menu
- Drawer: focus trap, Escape, restore focus, Donate inside

---

## Page hero

`PageHero`: eyebrow, title, description, image, overlay, breadcrumb, alignment, theme (`light` | `dark` | `photo`).

---

## Forms

- Labels always visible
- Errors in text, associated with `aria-describedby`
- Optional phone
- Success replaces the form with a confirmation, not a toast-only
- Isolate submit behind `src/lib/contact.ts`

---

## Accessibility

- Semantic landmarks: skip link, header, nav, main, footer
- Visible focus
- Icon-only buttons have `aria-label`
- Decorative images `alt=""`
- Content images descriptive alts
- ARIA only when native HTML is insufficient

---

## SEO

Every page: unique title, description, canonical, OG, Twitter, H1. Organization JSON-LD on layout. BreadcrumbList on inner pages. Article on stories.

---

## Forbidden patterns

- Generic NGO purple
- Neon, glassmorphism, huge radius cards
- Fake stats, fake quotes, fake logos
- Lorem ipsum
- `any` in product types
- Hardcoded hex in components
- Multiple icon libraries
- Donate CTA in every block
