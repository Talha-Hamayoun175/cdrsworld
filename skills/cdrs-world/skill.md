# CDRS World Frontend Development Skill

Use this file as the development source of truth for the CDRS World website rebuild.

## Brand

- Organization: Comprehensive Disaster Response Services (CDRS)
- Tagline: In Times of Need
- Signature line: Compassion in Action
- Feeling: human, compassionate, trustworthy, professional, warm, hopeful, editorial
- Promise: CDRS turns compassion into measurable action
- Do not invent facts, partners, stats, testimonials, or donation methods

## Colors

Tokens in `src/styles/tokens.css` and Tailwind `@theme`.

- Primary: `#007FD8`
- Secondary: `#005590` / deep `#003A63`
- Accent gold: `#ECCD52`
- Text on gold: `#3D3208` (never `#9D8937`)
- Canvas: `#F7F4EC`
- Surface: `#FFFFFF`
- Text: `#1A2330`
- No purple SaaS gradients. No neon. No site-wide dark mode.

## Typography

- Display/H1: Fraunces via `next/font`
- UI/body: Plus Jakarta Sans via `next/font`
- One H1 per page
- Eyebrows: uppercase, tracked, 12px, weight 700
- Do not load fonts from CSS URLs

## Layout

- Container max 1280px
- Gutters 20 / 24 / 32
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160
- Asymmetric editorial splits preferred over endless 3-column card grids
- Mobile is designed, not stacked as an afterthought

## Components

Reuse: Header, MobileNavigation, Footer, Container, Section, SectionHeading, Button, LinkButton, ImageWithOverlay, ProjectCard, ImpactCard, ImpactCounter, TeamCard, StoryCard, DocumentCard, DonationCard, CTASection, Breadcrumbs, PageHero, SocialLinks, ContactForm, Gallery.

If a page file grows hard to read, split it. Do not duplicate page layouts.

## Spacing

Use the scale. No magic numbers like `13px` or `37px`.

## Motion

- `src/lib/motion.ts` variants only
- Viewport once, short, opacity + small translate
- Counters 1.2–1.8s, once, honor `prefers-reduced-motion`
- No scroll hijacking, no parallax, no looping attention tricks

## Accessibility

WCAG 2.2 AA where practical: semantic HTML, skip link, focus rings, labels, alts, keyboard drawer, contrast, reduced motion. Buttons are `<button>` or `<Link>` styled as buttons, never clickable divs.

## SEO

Unique title + description + canonical + OG per page. Organization JSON-LD from verified fields only. Sitemap and robots via App Router. Redirects in `next.config.ts`.

## Content rules

- Prefer existing copy
- Homepage metrics: 874 water projects; 57,215 animals; 1,123,347 humanitarian aid; 1,181,425 healthcare; 1,507,022 food
- Program pages keep their own labeled figures
- Never merge contradictory stats
- Legal: EIN 47-3837240, 501(c)(3), Pakistan trust, PCP
- Donation bank details must match `src/data/donations.ts` exactly

## Image rules

- Authentic CDRS photography first
- `next/image`, controlled aspect, `object-cover`
- Priority only above the fold
- Placeholders must be marked as placeholders
- No stock-photo substitution presented as field work

## Code rules

- Strict TypeScript, no `any`
- Content in `src/data/*`, types in `src/types/*`
- Server Components by default; `"use client"` only for motion, forms, nav, counters
- `cn()` for class merging
- CSS variables for tokens; Tailwind utilities in components
- No hardcoded repeated copy in JSX

## Performance

- App Router, next/font, next/image
- Minimal client JS
- No Mailmunch, no Wix, no unused Sentry
- Dynamic import heavy client widgets only if needed

## Responsive rules

Must work at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920. Header, hero crop, donate, stats, forms, footer are mobile-critical.

## Forbidden patterns

- Wix UI clone
- Generic NGO template
- Fake CMS content
- Lorem ipsum
- Fake testimonials/partners/stats
- Multiple icon libraries
- Giant page components
- Exposing secrets
- Changing bank details

## Component conventions

- `components/ui` primitives
- `components/layout` shell
- `components/navigation`
- `components/sections` page sections
- `components/cards`
- `components/forms`
- Props typed; variants via CVA-like union types or simple maps
- Default export only for pages; named exports for components

## Naming conventions

- Files: kebab-case for routes, PascalCase for components, camelCase for data/utils
- Tokens: `brand-primary`, `text-secondary`, never `blue-500` in product UI
- Slugs: `clean-water`, `house-of-blessings`, `animal-welfare`

## Git conventions

- Conventional, imperative messages focused on why
- Do not commit `.env`, credentials, or private keys
- Do not commit huge unoptimized originals if a web-ready derivative exists
