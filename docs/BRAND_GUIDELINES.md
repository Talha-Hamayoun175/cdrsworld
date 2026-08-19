# CDRS Brand Guidelines

These tokens are derived from the live CDRS World website (logo, header, donate CTA, headings) and the on-site “CDRS BRAND GUIDELINES” texture asset. They are the source of truth for the Next.js rebuild.

Do not replace this system with generic NGO blues/purples or SaaS gradients.

---

## Brand idea

**Compassion + Action + Trust + Impact**

CDRS is a serious humanitarian organization. Color should feel warm, hopeful, and operational — not decorative.

- Blue carries trust, water, sky, and the globe mark.
- Gold carries action, donation, and “IN ACTION”.
- Cream / paper surfaces keep photography human.
- Deep navy is for emergency / disaster bands only, not a default dark theme.

**Dark mode is not a product requirement.** Photography and gold CTAs are designed for light surfaces. Use dark *sections*, not a site-wide dark theme.

---

## Logo

- Mark: concentric globe / ripple
- Wordmark: **CDRS**
- Tagline: **IN TIMES OF NEED**
- Clear space: at least the height of the “C” on all sides
- Do not recolor the mark to gold, black, or gradients
- Do not add drop shadows or 3D treatments
- On dark sections, reverse to white wordmark only if contrast holds; otherwise keep a light plaque behind the standard lockup

Primary file: `public/images/brand/cdrs-logo.png`

---

## Color tokens

CSS variables live in `src/styles/tokens.css` and are mapped into Tailwind.

### Primary

| Token | Hex | RGB | Use |
| --- | --- | --- | --- |
| `--color-brand-primary` | `#007FD8` | 0, 127, 216 | Logo, links, H2, active nav, info chips |
| `--color-brand-primary-strong` | `#006BB8` | 0, 107, 184 | Hover for primary actions that are blue |
| `--color-brand-primary-soft` | `#E8F4FC` | 232, 244, 252 | Soft surfaces, impact strip wells |

### Secondary

| Token | Hex | RGB | Use |
| --- | --- | --- | --- |
| `--color-brand-secondary` | `#005590` | 0, 85, 144 | Utility bar, secondary headings, disaster overlay base |
| `--color-brand-secondary-deep` | `#003A63` | 0, 58, 99 | Dark editorial bands, footer |

### Accent

| Token | Hex | RGB | Use |
| --- | --- | --- | --- |
| `--color-brand-accent` | `#ECCD52` | 236, 205, 82 | Donate surfaces, “IN ACTION”, highlight rules |
| `--color-brand-accent-strong` | `#D4B63A` | 212, 182, 58 | Donate hover |
| `--color-brand-accent-ink` | `#3D3208` | 61, 50, 8 | Text on gold (WCAG-safe replacement for `#9D8937`) |

The live site paints donate label as `#9D8937` on `#ECCD52`. That pair fails WCAG AA. The rebuild keeps the gold fill and uses **accent-ink** for text.

### Background / surface

| Token | Hex | Use |
| --- | --- | --- |
| `--color-background` | `#F7F4EC` | Page canvas (warm paper, not stark white) |
| `--color-background-soft` | `#EEF6FB` | Alternate bands |
| `--color-surface` | `#FFFFFF` | Cards, header, forms |
| `--color-surface-muted` | `#F3EFE4` | Nested wells |

### Text

| Token | Hex | Use |
| --- | --- | --- |
| `--color-text-primary` | `#1A2330` | Body and headings on light |
| `--color-text-secondary` | `#4A5563` | Supporting copy |
| `--color-text-muted` | `#6B7280` | Meta, captions |
| `--color-text-inverse` | `#FFFFFF` | Text on navy / photo overlays |

### Border / overlay

| Token | Value | Use |
| --- | --- | --- |
| `--color-border` | `#D9D3C6` | Card and form borders |
| `--color-border-strong` | `#C4BBA8` | Hover borders |
| `--color-overlay` | `rgba(0, 58, 99, 0.55)` | Photo overlays (dignity-preserving, not black crush) |
| `--color-overlay-strong` | `rgba(0, 58, 99, 0.72)` | Disaster / hero type protection |

### States

| Token | Hex | Use |
| --- | --- | --- |
| `--color-success` | `#2F6F4E` | Form success |
| `--color-warning` | `#B45309` | Caution |
| `--color-error` | `#B42318` | Form errors |
| `--color-focus` | `#007FD8` | Focus ring |

### Hover / focus

- Gold buttons: background `#D4B63A`, text `#3D3208`, ring 2px `#007FD8` offset 2px
- Blue text links: `#006BB8` underline
- Ghost / nav: text `#005590`
- Focus visible: 2px solid `--color-focus` with 2px offset; never `outline: none` without a replacement

### Dark section palette

Used only for disaster response, footer, and selected heroes:

- Background: `#003A63`
- Text: `#FFFFFF`
- Muted text: `#C5D7E6`
- Accent rule / CTA: `#ECCD52`
- Overlay photography: navy at 55–72% opacity, never a red emergency filter

### Gradients

Allowed:

- Soft paper: `linear-gradient(180deg, #F7F4EC 0%, #EEF6FB 100%)`
- Hero overlay: navy 0% → 72% at the type band
- Water section: primary at 8% over photography

Forbidden:

- Purple/blue SaaS mesh
- Neon
- Gold-to-blue diagonal hero washes that hide faces
- Glassmorphism over photography

---

## Accessibility contrast

Target WCAG 2.2 AA.

| Pair | Result | Rule |
| --- | --- | --- |
| `#1A2330` on `#F7F4EC` | Pass AAA | Default body |
| `#FFFFFF` on `#007FD8` | Pass AA for large text; use navy `#003A63` or gold+ink for small UI | |
| `#3D3208` on `#ECCD52` | Pass AA | Donate / accent buttons |
| `#FFFFFF` on `#003A63` | Pass AA | Dark sections |
| `#007FD8` on `#FFFFFF` | Pass AA for large type and UI | |
| `#9D8937` on `#ECCD52` | Fail | Do not use |
| `#949494` on `#FFFFFF` | Fail for small text | Do not use for nav |

Photography overlays must keep headline contrast ≥ 4.5:1 (or 3:1 if display size ≥ 24px / 18.5px bold).

---

## Photography

- Prefer authentic CDRS images.
- Crop for dignity: eyes, hands, work — not suffering as spectacle.
- Do not add fake captions claiming unnamed people gave testimonials.
- Placeholder images must be labeled “Placeholder — authentic CDRS photograph pending”.

---

## Iconography

Lucide only. 1.5px stroke. Primary blue or currentColor. No dual-tone packs, no Font Awesome mix.

---

## Motion

Calm, short, opacity + small translate. Gold and blue may ease; they must not pulse. See `docs/DESIGN_SYSTEM.md`.
