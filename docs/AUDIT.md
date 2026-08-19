# CDRS World Website Audit

**Source:** [https://www.cdrsworld.org/](https://www.cdrsworld.org/)  
**Audited:** 19 August 2026  
**Platform:** Wix (Thunderbolt / Editor Elements)  
**Purpose:** Baseline for a Next.js rebuild. No organizational claims were invented. Contradictory statistics are recorded, not merged.

---

## 1. Organization snapshot

| Field | Verified value | Source |
| --- | --- | --- |
| Legal name | Comprehensive Disaster Response Services (CDRS) | Donate, footer, GuideStar |
| Website | https://www.cdrsworld.org | Live site |
| Tagline | In Times of Need | Logo lockup |
| Hero line | Compassion IN ACTION | Homepage |
| US status | Tax-exempt 501(c)(3), Federal EIN 47-3837240 | Donate page, footer |
| Pakistan status | Registered as a trust; certified by Pakistan Centre for Philanthropy | Donate page, footer |
| US mailing address | 5204 Caitlins Way, Millsboro, Delaware 19966 | Contact, donate |
| Pakistan office | House #27, Street 687, G-13/3, Islamabad, Pakistan 44000 | Contact, donate |
| Founder | Timothy Todd Shea | Team, founder page |
| Primary geography | Pakistan (since 2005 earthquake); prior missions in Haiti, Japan, the Philippines, the United States | About |

Mission (homepage / about, used as canonical copy):

> Our mission is to improve the lives of impoverished and neglected human beings by providing quality healthcare, clean drinking water, and empowering youth and women through initiatives that focus on education, economic opportunity and community service. We provide relief and logistics in disasters and support differently-abled persons and families in crisis. Our compassionate staff and programs are serving underprivileged people as well as suffering animals across all major cities in Pakistan.

---

## 2. Existing pages and routes

### 2.1 Live pages (200)

| Old URL | Page title | Role |
| --- | --- | --- |
| `/` | HOME \| CDRSMAIN | Homepage |
| `/about` | ABOUT \| CDRSMAIN | Mission, objectives, volunteer CTA |
| `/our-history` | OUR HISTORY \| CDRSMAIN | Disaster-response timeline |
| `/our-history-2` | ABOUT THE FOUNDER \| CDRSMAIN | Todd Shea biography |
| `/our-team` | OUR TEAM \| CDRS WORLD | Team directory |
| `/our-ambassadors` | OUR AMBASSADORS \| CDRS WORLD | Ambassadors |
| `/our-history-1` | DOCUMENTATION & REPORTS \| CDRSMAIN | PDFs, audits, letters |
| `/projects` | OUR PROJECTS \| CDRSMAIN | Project overview |
| `/h20cleanwaterproject` | CDRS H20 CLEAN DRINKING WATER PROJECT | Clean water + 2026 packages |
| `/houseofblessings` | HOUSE OF BLESSINGS PROJECT | Widows and orphans |
| `/cdrsbenjiproject` | BENJI PROJECT FOR ANIMAL WELFARE | Animal welfare |
| `/disasterrelief` | CDRS DISASTER LOGISTICS | Disaster response |
| `/cdrsmaridastarkhwan` | CDRS RELIEF MISSIONS & MARI DASTARKHWAN | Food / cooked meals |
| `/healthcare` | HEALTHCARE \| CDRSMAIN | Healthcare facilities |
| `/construction` | CONSTRUCTION PROJECTS | Homes, schools, clinics |
| `/wipe-out-thirst` | WIPE OUT THIRST \| CDRS WORLD | Student water campaign |
| `/contactus` | CONTACT US \| CDRS WORLD | Contact + form |
| `/donate` | DONATE \| CDRS WORLD | US / Pakistan donation |

### 2.2 URLs that 404 (do not preserve as primary routes)

These appear in older inventories / previous Webflow site, not on the current Wix IA:

| URL | Status | Notes |
| --- | --- | --- |
| `/h20` | 404 | Actual route is `/h20cleanwaterproject` |
| `/house-of-blessings` | 404 | Actual route is `/houseofblessings` |
| `/benji-project` | 404 | Actual route is `/cdrsbenjiproject` |
| `/become-a-volunteer` | 404 | Volunteer is a Wix button/form on `/about`, not a page |
| `/cdrs-team` | 404 | Legacy Webflow team page |

### 2.3 Sitemap / robots

- `robots.txt` exists and allows `/`, blocks `*?lightbox=`, and points to `https://www.cdrsworld.org/sitemap.xml`.
- `sitemap.xml` returned **HTTP 500** at audit time. This is a live SEO failure.

---

## 3. Existing navigation

### Desktop header

1. Logo → `/`
2. HOME
3. ABOUT (dropdown)
   - Our History
   - About the Founder
   - Our Team
   - Our Ambassadors
   - Documentation & Reports
4. OUR PROJECTS (dropdown)
   - CDRS H20 Clean Drinking Water Project
   - House of Blessings Project
   - Benji Project for Animal Welfare
   - CDRS Disaster Logistics
   - CDRS Relief Missions & Mari Dastarkhwan
   - Healthcare
   - Construction Projects
   - Wipe Out Thirst
5. CONTACT US
6. DONATE (pill CTA)
7. Utility bar: THE BENJI SHOP → `http://www.thebenjishop.com/`
8. Social icons

### Footer

Repeated ABOUT / PROJECTS trees, social icons, and legal registration paragraph. No dedicated Impact, Get Involved, News, or Volunteer top-level items.

### UX issues

- Dropdowns are long and overlapping (projects list is 8 items).
- Page titles in the CMS are inconsistent (`CDRSMAIN` vs `CDRS WORLD`).
- Donate is visible, but donation instructions live only on `/donate`.
- Volunteer has no dedicated route.
- Fundraiser CTA is repeated on almost every page (Wix / Give Lively embed).

---

## 4. Existing content inventory

### 4.1 Homepage

- Sticky-style donate messaging: “Give a Little. Help A Lot.” / “Every Dollar Goes a Long Way”
- Hero slideshow of real CDRS water / field photography
- Headline: Compassion / IN ACTION
- Full mission paragraph
- Project teasers: Clean Water, House of Blessings, Benji, Wipe Out Thirst
- YouTube project overview videos
- Give Lively fundraiser CTA
- Impact blocks: disaster, healthcare, food
- Footer legal copy

### 4.2 About

- Hero: Restoring HOPE
- Mission
- Nine numbered objectives (disaster aid, healthcare, health education, women/youth, community health leadership, clean water, homes, schools, animal welfare)
- Organization description and international history
- Volunteer CTA
- Fundraiser CTA

### 4.3 History (`/our-history`)

Timeline of Pakistan emergency responses from 2005 AJK earthquake through 2022 floods. Copy includes typos (“Singh” for Sindh; date order “June 2009 TO AUGUST 2008”).

### 4.4 Founder (`/our-history-2`)

Long-form Todd Shea biography: music background, 9/11, Katrina, 2005 Pakistan earthquake, Haiti, Japan, Sandy, Greece/Syria, Haiyan, North Waziristan, Justin Shea, CDRS Youth, Cat Savers International (2026), development work. Contact: `toddshea@cdrsworld.org`.

### 4.5 Team (`/our-team`)

**Leadership / operations**

| Name | Title |
| --- | --- |
| Timothy Todd Shea | Founder, CDRS |
| Salman Rafique | CEO |
| Ayaz Ali | Director Finance |
| Junaid Nazir | Director Operations |
| Zafar Iqbal | Chairman |
| Dr. Khalil A. Khan | Country Director |
| Aam Azam | President, Friends of CDRS USA & Europe |
| Abaid ur Rahman Zafar | Senior Director Operations |
| Inam Mughal | Director Operations |
| Ahssan Iqbal | Admin & Finance Officer |

**House of Blessings**

| Name | Title |
| --- | --- |
| Fozia Tahira | Director HOB |
| Asifa | Manager HOB Morgah RWP |
| Hajra Latif | HOB Assistant Manager (site spelling: “Asistant”) |

**Benji Project**

| Name | Title |
| --- | --- |
| Sarah Jahangir | Director CDRS Benji Project |
| Dr. QuratulAin Shafqat | Director Veterinary Services |
| Sheema Khan | Shelter Manager Karachi |

### 4.6 Ambassadors

- **Nida Jamal** — Ambassador for Children’s Health and Safety (bio present visually; text extraction incomplete)
- **Zunera Zulfiqar** — Ambassador for Widows & Orphans (full quote on page)

### 4.7 Projects (summaries)

See `docs/CONTENT_MIGRATION.md` for full copy mapping. Major programs:

- Clean water / H2O
- House of Blessings
- Benji animal welfare
- Disaster logistics
- Healthcare
- Mari Dastarkhwan food
- Construction
- Wipe Out Thirst (Armaan Sultan / CDRS-administered)

---

## 5. Impact statistics (do not merge)

Homepage figures are treated as the **latest org-wide homepage snapshot**. Project pages often show older or more granular numbers. Historical figures must stay labeled.

### 5.1 Homepage (primary public snapshot)

| Metric | Value |
| --- | --- |
| Clean water projects | 874 |
| Animals fed, rescued, sheltered, or provided medical care | 57,215 |
| People provided humanitarian aid | 1,123,347 |
| People provided healthcare & medicines | 1,181,425 |
| People provided with food | 1,507,022 |

### 5.2 `/projects` (older / inconsistent)

| Metric | Value |
| --- | --- |
| Water projects | 750+ |
| Animals | 53,224 |
| Humanitarian aid | 1,346,383 |
| Healthcare | 1,106,826 |
| Food | 1,114,487 |

**Do not use `/projects` numbers on the new homepage.** They contradict the homepage and several program pages.

### 5.3 Program-page figures (keep on those pages)

**Clean water (`/h20cleanwaterproject`)**

- Body copy still says “760 water projects”; the counter says **874+**
- 992,628 people given access to clean water nationwide
- 496,314 livestock & animals given access to clean water
- 2026 donation packages with USD prices (RO plants, filtration, borehole, well, handpump, gravity flow)

**Healthcare (`/healthcare`)**

- 1,140,421 total patients treated (all-time, page-specific)
- 804,207 disaster medical camps 2006–2025
- 50,672 non-disaster medical camps 2006–2024
- 585,766 patients 15+
- 554,655 patients under 14
- Clinic breakdowns: MCHC Swat 153,837; CMCC Kharian 131,705
- Gender/age facility counts in body copy

**Disaster (`/disasterrelief`)**

- 1,123,347 people provided humanitarian aid (matches homepage)
- 130,637 people served in 2022 floods
- 28,515 farm animals helped in floods and other disasters

**Food (`/cdrsmaridastarkhwan`)**

- 511,746 breakfast
- 624,856 dinner
- 90,710 iftar 2021–2025
- 29,400 ration packs
- 18,800 people served in disasters
- Daily: 300 breakfast + 300 dinner servings (Islamabad / Rawalpindi)
- Partner: Mari Petroleum Company Limited (MPCL)

**House of Blessings**

- 214 children and mothers residing as of December 2025
- Established: Islamabad 2019, Karachi 2022, Bani Gala 2024
- 8,316 clothing & shoes
- 6,173 school supplies & computers

**Benji**

- 9,993 dogs vaccinated for rabies
- 900+ animals in shelters
- 6,343 dogs & cats spayed & neutered
- 4 shelters nationwide
- 25,000 animals fed
- External site: https://www.cdrsbenji.org/

**Construction** — same page contains two generations of copy. Prefer the later block that cites December 2025:

- Non-housing: 17 projects, 16,392 beneficiaries (BHU, 13 school, mosque, 2 orphanage repair)
- Non-disaster homes: 235 families / 1,880 people
- Flood homes: 3 projects, 105 families / 840 people
- MARI 2022 flood houses: 45 completed by December 2025

An older paragraph on the same page (January 2024, 12 of 45 houses, 15,792 non-housing) must not be mixed in.

---

## 6. Brand elements

### 6.1 Logo

- Circular blue globe / ripple mark + wordmark **CDRS**
- Subline **IN TIMES OF NEED**
- Asset: `https://static.wixstatic.com/media/b77582_97c6537c135d439ba1c70e257261f380~mv2.png`
- Used on white header; not reversed in the current header

### 6.2 Colors (computed from live CSS)

| Role | RGB | Hex | Usage |
| --- | --- | --- | --- |
| Primary blue | `rgb(0, 127, 216)` | `#007FD8` | Logo, active nav, headings, Learn more |
| Secondary navy | `rgb(0, 85, 144)` | `#005590` | Utility bar, some links |
| Accent gold | `rgb(236, 205, 82)` | `#ECCD52` | Donate pill, “IN ACTION”, Benji Shop text |
| Donate label on gold | `rgb(157, 137, 55)` | `#9D8937` | Donate button text (poor contrast) |
| Nav idle | `rgb(148, 148, 148)` | `#949494` | Header links |
| White | `rgb(255, 255, 255)` | `#FFFFFF` | Surfaces |
| Black | `rgb(0, 0, 0)` | `#000000` | Body |

A Wix image named **“CDRS BRAND GUIDELINES (SHARED).png”** is used as a faint node/network background texture, not as a readable guidelines document.

### 6.3 Typography (live)

Wix-hosted mix:

- Custom uploaded display sans (`wfont_b77582_…`)
- Made for Display Bold / Made for Text
- DIN Next Light
- Helvetica Neue
- Futura LT Book
- Script / cursive for “Compassion”

Body fallback: Arial / Helvetica. Heading hierarchy is broken (multiple H1s, H4s used as section labels).

### 6.4 Voice

Human, direct, slightly informal. Recurring phrases: “Compassion in Action”, “In Times of Need”, “Give a Little. Help A Lot.”, “Restoring Hope”, “Rehabilitating Hope”. Avoid inventing slogans beyond these.

---

## 7. Assets

### 7.1 Photography

Authentic CDRS photography is abundant on Wix CDN (`static.wixstatic.com/media/b77582_…`):

- Water projects (children at taps, village signs, clay pots)
- House of Blessings
- Disaster response / flood relief
- Healthcare / outdoor facilities
- Benji animals and shelters
- Team studio portraits
- Founder speaking at a podium

Most images have empty or filename-based `alt` text.

### 7.2 Video

- Clean water documentary: `https://youtu.be/M6gIOATlQD8?list=PLF1F_kRPUNIFIUAaFFUJ3Txo31RRng0lM`
- Additional Wix media players on project pages
- YouTube channel: `https://www.youtube.com/channel/UCuGWnwcfouvF07XVf66vTQQ` (footer also uses `/c/CDRSWorld`)

### 7.3 Documents (`/our-history-1`)

Verified public PDFs (link wiring is messy; several year labels point at the same 2017 file):

| Label | URL |
| --- | --- |
| IMANA for CDRS | `https://assets-global.website-files.com/62f56eba95d678d61e2c74dd/637fa814516486310524a203_IMANA%20Letter%20for%20CDRS.pdf` |
| PCP certificate / other Wix PDFs | `/_files/ugd/b77582_*.pdf` |
| Audit 2022 | `https://assets-global.website-files.com/63d3c349a0e9d86eefa7115e/65c202a81cf1396c0cf6da76_Audit%20Report_CDRS_2022_compressed.pdf` |
| Audit 2021 | `https://assets-global.website-files.com/63d3c349a0e9d86eefa7115e/65c20334a0a430026ae55469_Audit%20Report_CDRS_2021_compressed.pdf` |
| Audit 2019 | `https://assets-global.website-files.com/62f56eba95d678d61e2c74dd/62f56eba95d678760c2c752b_2019.pdf` |
| Audit 2018 | `https://assets-global.website-files.com/62f56eba95d678d61e2c74dd/62f56eba95d67844f02c752c_2018.pdf` |
| Audits labeled 2016 / 2017 / 2024 / 2025 | Several hrefs resolve to `.../62f56eba95d678c9952c75fa_2017.pdf` — **data integrity issue** |

Also listed without always-working downloads: GlobalGiving letter, UKMAP letter, Imran Khan Foundation letter, corporate profile, 2014–2018 report, 2020 flood report.

---

## 8. Forms

| Form | Location | Fields | Destination |
| --- | --- | --- | --- |
| Contact | `/contactus`, `/donate` | First name, last name, email, phone, message | Wix form (reCAPTCHA present in scripts) |
| Volunteer | `/about` button “APPLY TO BE A VOLUNTEER” | Wix lightbox / form (no dedicated URL) | Unknown backend |
| Fundraiser | Site-wide | Give Lively | `https://secure.givelively.org/donate/comprehensive-disaster-response-services-cdrs/fundraisers/new` |

---

## 9. Donation flows

Preserve exactly. Do not invent processors.

### United States

- Wells Fargo branch deposit  
  - Account name: Comprehensive Disaster Response Services  
  - Account number: 6734874701
- Check to: 5204 Caitlins Way, Millsboro, Delaware 19966
- Zelle: `toddshea@cdrsworld.org`
- PayPal: `https://www.paypal.com/paypalme/cdrsworld`
- Tax note: 501(c)(3), EIN 47-3837240, US-deductible

### Pakistan

- JS Bank  
  - Account name: CDRS (Comprehensive Disaster Response Services)  
  - Account number: 0000877752  
  - IBAN: PK24JSBL9530000000877752  
  - SWIFT: JSBLPKKA  
  - Branch: F8 Markaz, Islamabad  
  - Branch code: 95302
- Cheque to Islamabad office address
- Tax note: Pakistan trust + PCP; donations tax-deductible for Pakistan taxpayers

### Other giving

- Give Lively personal fundraisers
- Clean water project packages (priced USD, 2026)
- House of Blessings child/widow sponsorship CTA (no separate checkout captured)
- Benji monthly shelter-pet sponsorship (Benji site)
- Benji Shop: `http://www.thebenjishop.com/`

---

## 10. External links (verified)

| Type | URL |
| --- | --- |
| Instagram | https://www.instagram.com/cdrs_world/ |
| Facebook | https://www.facebook.com/CDRSPK |
| X / Twitter | https://twitter.com/cdrsworld |
| LinkedIn | https://pk.linkedin.com/company/cdrs-comprehensive-disaster-response-services |
| YouTube | https://www.youtube.com/channel/UCuGWnwcfouvF07XVf66vTQQ |
| Benji Shop | http://www.thebenjishop.com/ |
| Benji program site | https://www.cdrsbenji.org/ |
| Give Lively | https://secure.givelively.org/donate/comprehensive-disaster-response-services-cdrs/fundraisers/new |
| PayPal | https://www.paypal.com/paypalme/cdrsworld |
| GuideStar | https://www.guidestar.org/profile/47-3837240 |
| Charity Navigator listing | EIN 473837240 |

Partners named in copy (do not display as a logo wall unless assets are supplied): APPNA, IMANA, UK Medical Aid, Alliance, American Pakistan Foundation, Brigade of Mercy, Give To The World, OBAT Helpers, Imran Khan Foundation, GlobalGiving, MPCL / Mari Petroleum, Pakistan Centre for Philanthropy.

---

## 11. Contact information

### United States

- 5204 Caitlins Way, Millsboro, Delaware 19966
- +1 703 469 7399
- Founder email: toddshea@cdrsworld.org

### Pakistan

- House #27, Street 687, G-13/3, Islamabad, Pakistan 44000
- 051-2301354
- +92 300 5029705

### Animal rescue hotline (site)

- +92 310 5049720

### Benji shelters (cdrsbenji.org — supporting, not invented)

- Karachi: Plot # D8, Deh Khar Kharo, Damloti Road, District Malir, Karachi. Phone 0300 2246736
- Islamabad: CDRS Benji Project Facility, Block E, Gulberg Greens, Islamabad 44000. Phone 0310 5049720
- Visiting: Fridays & Saturdays, noon–4pm

GuideStar still lists an older Ashburn, VA address. **Do not use it** unless CDRS confirms; public site uses Millsboro, DE.

---

## 12. SEO issues

- Titles are CMS leftovers: `HOME | CDRSMAIN`
- Missing or weak meta descriptions
- No unique Open Graph image / description on homepage
- Multiple H1s per page; H4s used as UI labels
- Image alts empty or filenames
- `sitemap.xml` 500 error
- Duplicate YouTube channel URLs
- Inconsistent canonical story (www vs non-www both resolve)
- Broken / stale internal inventory URLs (`/h20`, `/house-of-blessings`, etc.)
- Document year labels miswired to the wrong PDFs
- No Article/News section despite storytelling photography
- “top of page / bottom of page” Wix landmarks leak into text extractors

---

## 13. UX issues

- Visual language is Wix-template: pill donate, repeating fundraiser block, decorative node PNG
- Hero is a cropped slideshow; overlay type is large but not scannable on mobile
- Impact numbers appear late and conflict across pages
- Donate page dumps bank details as a wall of text
- Contact form duplicated on donate page
- Project pages reuse the same “Give the gift of clean drinking water” closer regardless of topic (even Benji)
- Construction page publishes two contradictory drafts
- No dedicated Impact, Get Involved, Stories, or Volunteer pages
- Team cards are a flat grid with no bios
- Ambassadors page incomplete (Nida bio not fully in text layer)
- Gold-on-yellow donate text fails contrast
- Keyboard / skip link exists (Wix default) but focus styles are inconsistent

---

## 14. Performance / technology

Observed scripts and infrastructure (do **not** port wholesale):

- Wix Thunderbolt + Parastorage CDN
- React 18.3.1 (Wix runtime)
- Sentry 7.120.3 browser SDK
- Google reCAPTCHA
- Mailmunch
- Wix eCommerce remnants possible (not a public shop on this domain)
- Give Lively
- YouTube embeds
- Google Cloud / Wix media CDN
- GSAP / Lodash not confirmed as first-party product code; likely Wix internals

Concerns: large JS, unoptimized hero crops, layout shift from slideshow, third-party Mailmunch, Sentry loaded on every page, no modern image `priority` strategy beyond Wix.

---

## 15. Accessibility

- Skip to main content is present
- Contrast failures: gold donate label, grey nav on white
- Non-semantic heading soup
- Empty alts
- Slideshow prev/next exist but decorative
- Forms have visible labels; error behavior not fully audited
- No documented reduced-motion handling
- Links named “LEARN MORE” without unique accessible names in many places

---

## 16. Content inconsistencies (must resolve in data layer)

1. Water project count: 760 vs 874 vs 750+ vs “nearly 900”
2. Humanitarian aid: 1,123,347 vs 1,346,383
3. Healthcare: 1,181,425 vs 1,140,421 vs 1,106,826
4. Food: 1,507,022 vs 1,114,487 vs Dastarkhwan component totals
5. Animals: 57,215 vs 53,224 vs Benji component metrics
6. Benji shelters: founder copy “three shelters” vs Benji page “4”
7. Construction: 2024 draft vs December 2025 draft on the same URL
8. US address: Millsboro DE (site) vs Ashburn VA (GuideStar)
9. Audit PDFs mislabeled by year

**Rebuild rule:** Homepage uses homepage snapshot. Program pages use that program’s latest labeled figures. Never average or invent a blended number.

---

## 17. Pages that need redirects

See `docs/URL_MIGRATION.md`. Highest priority: all live Wix slugs above, plus common guessed slugs (`/h20`, `/benji-project`, `/contact`, `/our-history-2` → `/about/founder`).

---

## 18. Rebuild implications

Keep:

- Brand blue + gold
- Logo and tagline
- Mission copy
- Donation details
- Contact details
- Real photography
- Verified metrics with source labels
- Team, founder, history, documents, ambassadors
- Give Lively and PayPal as external actions
- Benji / Benji Shop as external program properties

Replace:

- Wix IA and visual system
- Repeated fundraiser wall
- Generic water CTA on non-water pages
- Broken SEO titles
- Conflicting stats on overview pages
- Mailmunch / Wix runtime / unnecessary Sentry unless configured later
