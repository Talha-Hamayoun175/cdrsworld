# Implementation Report

Rebuild of [https://www.cdrsworld.org/](https://www.cdrsworld.org/) into a Next.js App Router site. Source of truth: `docs/AUDIT.md`, `docs/BRAND_GUIDELINES.md`, `docs/DESIGN_SYSTEM.md`, `skills/cdrs-world/skill.md`.

## What was migrated

- Mission, legal, EIN, US/Pakistan registration, and PCP certification copy
- Contact details (Millsboro DE, Islamabad, phones, animal rescue hotline)
- Donation instructions (Wells Fargo, Zelle, PayPal, JS Bank, mailed checks) unchanged
- Team directory (all named staff and titles)
- Founder biography (Todd Shea / Justin Shea / Cat Savers International mention)
- History timeline of Pakistan emergencies
- Ambassadors (Nida Jamal bio; Zunera Zulfiqar quote)
- Program copy for water, healthcare, disaster, HOB, Benji, food, construction, Wipe Out Thirst
- 2026 water project package prices
- Public PDF links from Documentation & Reports
- Social profiles, Benji site, Benji Shop, Give Lively
- Authentic CDRS photography via the existing Wix media CDN (`next/image` remote patterns)

## What was redesigned

- Information architecture: About, Our Work, Impact, Get Involved, Stories, Donate, Contact
- Brand system from live colors (CDRS blue `#007FD8`, navy `#005590`, gold `#ECCD52`) with accessible gold button text
- Editorial typography: Fraunces + Plus Jakarta Sans via `next/font`
- Homepage as a cinematic, sectioned story instead of a Wix slideshow + repeating fundraiser block
- Donate page as two scannable regions (USA / Pakistan)
- Project detail template shared by all programs
- Reports as a document library
- Motion system with reduced-motion support
- SEO titles, canonicals, sitemap, robots, Organization JSON-LD

## New routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/about` | Who we are, mission, objectives |
| `/about/history` | Timeline |
| `/about/founder` | Todd Shea |
| `/about/team` | Team directory |
| `/about/ambassadors` | Ambassadors |
| `/about/reports` | Documents |
| `/projects` | Program index |
| `/projects/[slug]` | Program template |
| `/impact` | Labeled metrics |
| `/get-involved` | Donate / volunteer / fundraise / partner |
| `/donate` | Giving instructions |
| `/stories` | Story index |
| `/stories/[slug]` | Story template |
| `/contact` | Offices + form |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Robots |

## Redirects

308 redirects in `next.config.ts` from all live Wix slugs and common 404 guesses. See `docs/URL_MIGRATION.md`.

## Components

Layout: `Header`, `Footer`, `Logo`  
UI: `Button`, `LinkButton`, `Container`, `Section`, `SectionHeading`, `PageHero`, `Breadcrumbs`, `ImageWithOverlay`, `ImpactCounter`, `CTASection`, `Gallery`, `Reveal`, `SocialLinks`  
Cards: `ProjectCard`, `StoryCard`, `TeamCard`, `DocumentCard`, `DonationCard`  
Forms: `ContactForm`  
Home: `HomeHero` + `HomeSections`

## Design system

CSS tokens in `src/styles/tokens.css`, mapped through Tailwind v4 `@theme`. Documented in `docs/DESIGN_SYSTEM.md`.

## Data layer

Typed files in `src/data/` and `src/types/`: projects, impact, team, donations, documents, stories, navigation, contact, history, people, programs, media.

Homepage impact snapshot (do not mix with older `/projects` counters):

- 1,123,347+ humanitarian aid
- 1,181,425+ healthcare
- 1,507,022+ food
- 874+ water projects
- 57,215+ animals

## Dependencies

- `next` 16, `react` 19, TypeScript strict
- Tailwind CSS 4
- `motion`
- `lucide-react`
- `clsx` + `tailwind-merge`

Not migrated: Wix runtime, Mailmunch, reCAPTCHA, Sentry, GSAP, Lodash. Give Lively and PayPal remain external links.

## SEO

- Unique metadata helper `createMetadata`
- Canonical + Open Graph + Twitter
- Organization JSON-LD (verified fields only)
- Article JSON-LD on stories
- `sitemap.ts` / `robots.ts`
- Redirects preserve legacy URLs

## Accessibility

- Skip link, landmarks, one H1 per page
- Visible focus styles
- Form labels and error association
- Keyboard mobile menu close via navigation
- Contrast-safe donate button (`#3D3208` on gold)
- `prefers-reduced-motion` for counters and reveals
- Team image alts use names

## Performance

- App Router static generation (29 routes)
- `next/font` (no remote CSS fonts)
- `next/image` with lazy-load except heroes
- Server Components by default; client only for header, motion, counters, form
- Lint, `tsc --noEmit`, and `next build` all pass

## Remaining TODOs

- Replace remote Wix image URLs with locally optimized originals when CDRS provides an asset export
- Confirm which financial PDFs belong to 2023–2025 (live site miswires several years to the 2017 file)
- Wire `CONTACT_WEBHOOK_URL` to email/CRM; until then submissions log in development
- Optional Sentry via env if operations want monitoring
- Volunteer was a Wix lightbox; current flow uses `/contact` until a dedicated form backend exists
- Nida Jamal portrait and any additional team bios were not in the text layer
- Cat Savers International has no standalone page (mentioned only in founder copy, as published)
- Visual QA in a browser at 320–1920px after `npm run dev` (build is green; live device pass still recommended)
- Lighthouse on a deployed URL (local `next start` after deploy)

## Environment variables

See `.env.example`:

```
NEXT_PUBLIC_SITE_URL=https://www.cdrsworld.org
CONTACT_WEBHOOK_URL=
```

Do not commit secrets.

## Deployment

1. Copy `.env.example` to `.env.local` (or host env vars)
2. `npm install`
3. `npm run build`
4. `npm start` or deploy the project to Vercel / any Node host that supports Next.js
5. Set production `NEXT_PUBLIC_SITE_URL` to the public domain
6. Point DNS when ready; keep 308 redirects so existing Wix links do not 404

Local development: `npm run dev` (Turbopack).
