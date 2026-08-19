# Content Migration

Maps live Wix content to the Next.js information architecture. Copy is reused; grammar is cleaned only where it does not change facts. Contradictory statistics are not blended.

| Existing page | New page | Content migrated | Content rewritten | Assets migrated | Redirect required | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `/` | Mission; Compassion in Action; Give a Little; project teasers; homepage impact snapshot (874 water, 57,215 animals, 1,123,347 aid, 1,181,425 healthcare, 1,507,022 food); legal footer | Structure only. Hero supporting line shortened. Fundraiser block moved to Get Involved | Hero water photography; logo; project stills | No (same URL) | Do not import `/projects` older metrics onto the homepage |
| `/about` | `/about` | Mission; 9 objectives; US/PK registration; international history; volunteer invite | Objectives as a scannable list. Remove duplicate mission dump | About photography | Yes, keep `/about` | Volunteer becomes `/get-involved#volunteer` |
| `/our-history` | `/about/history` | Emergency timeline 2005–2022 | Fix “Singh”→Sindh in display copy; keep event facts; fix reversed 2008/2009 label as a TODO if still ambiguous | None required | Yes | Timeline component |
| `/our-history-2` | `/about/founder` | Full Todd Shea biography; Justin Shea; Cat Savers International mention; toddshea@cdrsworld.org | Light copy edit for typos (“Tsumani”, “reluef”) without changing meaning | Founder portrait | Yes | Do not invent awards |
| `/our-team` | `/about/team` | All named staff and titles | Group into Leadership, Operations, House of Blessings, Benji | Team portraits from Wix | Yes (`/our-team`) | No bios on source page — do not invent them |
| `/our-ambassadors` | `/about/ambassadors` | Zunera Zulfiqar quote + role; Nida Jamal name/role from page + public ambassador copy on the same URL | Preserve quotes as quotes | Ambassador portraits | Yes | Incomplete Nida text layer — use only what is on-page |
| `/our-history-1` | `/about/reports` | Document titles, years, download links | Card library UI. Flag miswired 2016/2017/2024/2025 PDFs | PDF hrefs as-is | Yes | Do not retitle a PDF year if the file is wrong |
| `/projects` | `/our-work` and `/projects` | Program list + overview paragraph | New grid; stats pulled from program pages / homepage snapshot, not the stale `/projects` counters | Project cards imagery | Yes | `/projects` remains as index of programs |
| `/h20cleanwaterproject` | `/projects/clean-water` | 874+ projects; 992,628 people; 496,314 livestock; package prices 2026; monitoring copy | Clarify 760-in-copy vs 874 counter: display **874+** as latest counter, keep body “operating in poor and remote communities” | Water photography | Yes | Packages are verified USD figures |
| `/houseofblessings` | `/projects/house-of-blessings` | HOB mission, 214 residents Dec 2025, site years, program pillars, Kashaf story CTA | Editorial layout; keep “1st class education” meaning (quality education) | HOB photography | Yes | Sponsorship CTA → donate contextual |
| `/cdrsbenjiproject` | `/projects/animal-welfare` | Origin 2021, TNVR, ambulance fleet, nationwide copy, 5 metrics, cdrsbenji.org | Humanitarian tone, not pet-store. Remove misplaced water CTA | Animal photography | Yes | External Benji site + shop |
| `/disasterrelief` | `/projects/disaster-response` | 2022 flood mission copy; 130,637; 1,123,347; 28,515 farm animals | Dignity-first disaster band | Flood photography | Yes | Copy is flood-centric; label it as such |
| `/healthcare` | `/projects/healthcare` | All clinic/camp figures and gender/age breakdown | Present as labeled metrics; do not round | Healthcare photography | Yes | 1,140,421 is page-specific all-time patients |
| `/cdrsmaridastarkhwan` | `/projects/food-relief` | MPCL partnership; 300+300 daily meals; component totals | Split daily program vs disaster food | Food distribution photography | Yes | Homepage 1,507,022 is org-wide food; page has component stats |
| `/construction` | `/projects/construction` | Dec 2025 construction figures and project types | **Drop the older January 2024 duplicate paragraph** | Construction photography | Yes | 45 MARI houses by Dec 2025 |
| `/wipe-out-thirst` | `/projects/wipe-out-thirst` | Armaan Sultan letter; 5 wells as of June 2025; EIN/PCP note | Keep student voice | Campaign imagery | Yes | Administered by CDRS |
| `/donate` | `/donate` | US + PK bank/Zelle/PayPal/check details; EIN; PCP | Scan-friendly two columns. Do not change numbers | None | No | Contact form not duplicated here |
| `/contactus` | `/contact` | US/PK addresses, phones, animal hotline, form fields | Modern split layout | None | Yes | Validation in-app |
| (repeated) fundraiser block | `/get-involved` | Give Lively paragraph + URL | One well-written fundraise section | None | N/A | Stop repeating on every page |
| (none) | `/impact` | Homepage + labeled program metrics | New page; sources noted in UI | Mixed photography | New | No invented totals |
| (none) | `/stories` | Kashaf HOB, flood 2022, water documentary as story entries from existing named content | Cards, not a fake CMS | Existing stills | New | Architecture ready for CMS |
| (none) | `/get-involved` | Volunteer copy from about; partner language from founder/about; fundraise; donate | Four actions | None | New | Volunteer form uses contact service until a dedicated backend exists |
| Legacy `/h20`, `/house-of-blessings`, `/benji-project`, `/become-a-volunteer`, `/cdrs-team` | See URL migration | None | N/A | N/A | Yes | Old guesses / Webflow |

## Copy rules used in the rebuild

- Reuse mission, legal, donation, and contact text verbatim except spelling fixes listed above.
- Do not add “largest”, “best”, or “most trusted”.
- Named partners may appear in prose, not as a fabricated logo grid.
- Wipe Out Thirst remains Armaan Sultan’s campaign administered by CDRS.
- Cat Savers International is mentioned only as in the founder biography (created 2026); no separate fake program page unless later content is supplied.
