# grinbuck-technologies-web

Public-facing site for Grinbuck Technologies Inc., covering the homepage, the Grinbuck3D manufacturing venture, the ClickIT product, the team's About and Contact pages, and the Terms of Service and Privacy Policy.

**Company:** Grinbuck Technologies Inc., Victoria, BC  
**Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis, Resend

---

## Repository Structure

```
grinbuck-technologies-web/
├── app/
│   ├── layout.tsx                          # Noto font loading, metadata, SmoothScroll wrapper, scroll-restoration script
│   ├── page.tsx                            # `/`
│   ├── globals.css                         # Tailwind v4 @theme dark tokens, grain overlay, hover states, motion keyframes
│   ├── about/
│   │   ├── page.tsx                        # `/about`
│   │   └── images/                         # Founder portrait JPEGs
│   ├── contact/page.tsx                    # `/contact`
│   ├── terms/page.tsx                      # `/terms`
│   ├── privacy/page.tsx                    # `/privacy`
│   └── grinbuck3d/
│       ├── page.tsx                        # `/grinbuck3d`
│       ├── quote/page.tsx                  # `/grinbuck3d/quote`
│       └── clickit/
│           ├── page.tsx                    # `/grinbuck3d/clickit`
│           ├── quote/page.tsx              # `/grinbuck3d/clickit/quote`
│           └── pilot-kit/page.tsx          # `/grinbuck3d/clickit/pilot-kit`
├── components/
│   ├── PageShell.tsx                       # Nav + RevealScope-wrapped <main> + SiteFooter, used by every route
│   ├── Nav.tsx                             # Sticky nav (Ventures, About, Contact), Lenis scroll to #ventures on `/`
│   ├── SiteFooter.tsx                      # Footer link groups (ventures, company, legal)
│   ├── RevealScope.tsx                     # All GSAP scroll motion, driven by data attributes (see lib/reveal.ts)
│   ├── SmoothScroll.tsx                    # ReactLenis wrapper, synced to GSAP ticker, reduced-motion aware
│   ├── VentureCard.tsx                     # Homepage venture tile
│   ├── LegalPage.tsx                       # Shared layout for /terms and /privacy
│   ├── CtaButton.tsx                       # Square CTA link, brand or outline variant
│   ├── Eyebrow.tsx, StatusDot.tsx          # Small shared UI pieces
│   ├── Wordmark.tsx                        # Two-color "grinbuck" wordmark
│   ├── BeatStack.tsx                       # Stacks short prose "beats" instead of one dense paragraph
│   ├── motion/                             # Decorative CSS motion graphics (WireCube, Ticker, VentureMotif, ToolpathPreview, ClickPulse, ScanLine)
│   └── forms/                              # FormPageLayout, fields, and one component per form
├── lib/
│   ├── content/                            # Page copy: home, grinbuck3d, clickit, about, legal
│   ├── ventures.ts                         # Venture list (array-based)
│   ├── subBrands.ts                        # Grinbuck3D product lines (array-based)
│   ├── clickitProducts.ts                  # ClickIT's product and sound variants
│   ├── navigation.ts                       # Nav items, footer groups, active-state helper
│   ├── constants.ts                        # Site info, layout, scroll and animation constants
│   ├── typography.ts                       # Shared text styles
│   ├── styles.ts                           # Shared layout styles (container, grids, bands)
│   ├── reveal.ts                           # Data-attribute names RevealScope animates
│   ├── gsap.ts                             # Single GSAP registration point
│   ├── resend.ts                           # sendInquiryEmail, shared Resend send call for every form
│   └── actions/                            # Server actions and shared form state type
└── public/                                 # Wordmarks, logos, OG image, venture logos
```

---

## Routes

| Route | Page |
|---|---|
| `/` | Homepage: hero, ventures index, About teaser |
| `/about` | Team roster: founder bios and portraits for Sarshad Abubaker and Kavita Uttam |
| `/contact` | General contact form |
| `/grinbuck3d` | Grinbuck3D venture landing page (3D-print production) |
| `/grinbuck3d/quote` | Grinbuck3D manufacturing enquiry form (prototyping and production runs) |
| `/grinbuck3d/clickit` | ClickIT product marketing page, a sub-brand under Grinbuck3D |
| `/grinbuck3d/clickit/quote` | ClickIT quote and shop request form (personal, training, or bulk order) |
| `/grinbuck3d/clickit/pilot-kit` | ClickIT pilot-kit quote request form, for institutions |
| `/terms` | Terms of Service (draft, pending legal review) |
| `/privacy` | Privacy Policy (draft, pending legal review) |

The nav lists Ventures, About, and Contact. Ventures links to `/#ventures` and stays active on every `/grinbuck3d` page, so Grinbuck3D doesn't get its own nav slot. There is no dedicated `/grinbuck3d/clickit/shop` route. "Shop the clicker" CTAs on the ClickIT page point to `/grinbuck3d/clickit/quote`.

---

## Ventures and Sub-brands

`lib/ventures.ts` and `lib/subBrands.ts` are both array-based by design, documented in-file as a permanent architectural requirement: never collapse to a single object, regardless of how many entries exist.

| Venture | Status | Hosted |
|---|---|---|
| Grinbuck3D | Live | This repo, `/grinbuck3d` |
| tabMonk | Live | External, `tabmonk.com` |
| QP Quintet | In development | External, `qpquintet.ca` |

ClickIT is a sub-brand under Grinbuck3D (`lib/subBrands.ts`), the only product line listed there today. `lib/clickitProducts.ts` holds ClickIT's single product, The Clicker, and its two sound variants, silent and audible, shared by every ClickIT form that asks a buyer to pick one.

---

## Forms and Email

Four forms send transactional email through one shared helper, `sendInquiryEmail` in `lib/resend.ts`:

| Form | Route | Component |
|---|---|---|
| Contact | `/contact` | `components/forms/ContactForm.tsx` |
| Grinbuck3D quote | `/grinbuck3d/quote` | `components/forms/Grinbuck3dQuoteForm.tsx` |
| ClickIT quote and shop | `/grinbuck3d/clickit/quote` | `components/forms/ClickitQuoteForm.tsx` |
| ClickIT pilot kit | `/grinbuck3d/clickit/pilot-kit` | `components/forms/PilotKitForm.tsx` |

Each form is a Next.js server action in `lib/actions/inquiries.ts`. All four validate their required fields and a basic email pattern, then call `sendInquiryEmail`, which sends from `Grinbuck Technologies <grinbuck.web@tabmonk.com>` to the address in `CONTACT_EMAIL` (`lib/constants.ts`, currently `admin@grinbuck.com`), with the submitter's own address set as `replyTo`. Shared submit and success or error UI state comes from `lib/actions/formState.ts`; all four form pages share a page shell, `components/forms/FormPageLayout.tsx`.

Sending requires a `RESEND_API_KEY` environment variable (see `.env.example`) and a Resend-verified sending domain for `grinbuck.web@tabmonk.com`. Without a key configured, the build still succeeds, since the Resend client only throws when a send is actually attempted.

---

## Design System

Dark, engineering-styled theme: near-black surfaces, hairline rules, blueprint and dot grids, square corners everywhere, and one green accent.

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `#07090A` | Page background |
| `--color-surface` / `--color-surface-raised` | `#0B0E0D` / `#0D1110` | Panels, bands, form cards |
| `--color-ink` | `#E9EEE8` | Headings and primary text |
| `--color-subhead` / `--color-muted` / `--color-faint` | `#B9C3BC` / `#8A968E` / `#5E6B63` | Body, metadata, decoration |
| `--color-hairline` / `--color-hairline-strong` | `#1C2420` / `#2C3A32` | Rules and borders |
| `--color-brand` | `oklch(0.424 0.112 145.6)` (hex `#4A7C2F`) | The one accent color, shared by every Grinbuck-family property |
| `--color-brand-on-dark` | `oklch(0.72 0.16 145.6)` | Same hue, lightened for text and fills on dark (WCAG AA on `--color-paper`) |
| `--color-status-pending` | `#D9A441` | "In Development" status and the legal draft notice only |

| Role | Family | Scope |
|---|---|---|
| Body and headings | Noto Sans, `next/font/google`, `var(--font-sans)` | Site-wide |
| Eyebrows, labels, data | Noto Sans Mono, `next/font/google`, `var(--font-mono)` | Site-wide |

Shared text styles live in `lib/typography.ts` and shared layout styles in `lib/styles.ts`; page copy lives in `lib/content/`, so pages are layout only.

### Motion

- **Ambient graphics** (`components/motion/`) are pure CSS keyframe loops defined in `globals.css`: the homepage wireframe cube and capabilities ticker, each venture card's motif (printed layers, growth bars, IN to CA route), the Grinbuck3D toolpath preview, the ClickIT click pulse, and the About portrait scan line. All are `aria-hidden`.
- **Scroll motion** runs through one client component, `RevealScope`, wrapped around every page's `<main>` by `PageShell`. Pages opt elements in with data attributes (`data-reveal`, `data-reveal-delay`, `data-reveal-bar`, `data-hero-enter`, `data-hero-exit` inside a `data-hero-section`), so pages stay server components.
- **Reduced motion** disables every CSS animation in `globals.css`, and RevealScope registers its tweens through `gsap.matchMedia`, so nothing is left hidden.
- **First viewport.** On `/`, the hero and the ticker together fill exactly `100svh` minus the nav, so the ventures section always starts below the fold.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Animation | GSAP (`ScrollTrigger`, `CustomEase`), single registration point in `lib/gsap.ts` |
| Smooth scroll | Lenis, synced to GSAP's ticker |
| Email | Resend |
| Hosting | Vercel |
| Package manager | pnpm |

---

## First-time Setup (after cloning)

### 1. Install dependencies
```bash
pnpm install
```

### 2. Set up environment variables
Create `.env.local` in the repo root with:
```bash
RESEND_API_KEY=
```
Required for the contact, quote, and pilot-kit forms to send. The app runs and builds without it, but form sends will fail. See `.env.example`.

### 3. Run the app
```bash
pnpm dev
```
App runs at [http://localhost:3000](http://localhost:3000).

### 4. Checks
```bash
pnpm tsc --noEmit   # typecheck
pnpm lint           # eslint
pnpm build           # production build
```
This repo is standalone, not a pnpm workspace, so there is no `--filter` target to run these against.

---

## Deployment

| Setting | Value |
|---|---|
| Host | Vercel |
| Framework preset | Next.js |
| Root directory | `.` |
| Build command | `pnpm build` |
| Install command | `pnpm install` |
| Required environment variable | `RESEND_API_KEY`, for the contact, quote, and pilot-kit forms |

---

## Key Technical Decisions

- **Native scroll, no scene-snap.** The site was fully redesigned off an earlier scene-snap, curtain-wipe, cork-pinboard concept. The page body scrolls normally; Lenis (`components/SmoothScroll.tsx`) smooths the feel, and GSAP `ScrollTrigger` drives reveal-on-scroll animations only, never scroll itself.
- **One accent color.** `--color-brand` is shared by every Grinbuck-family property (grinbuck.com, Grinbuck3D, ClickIT, tabMonk, QP Quintet). `--color-brand-on-dark` and `--color-brand-mid` are tonal variants of the same hue, not separate colors.
- **One type system.** Noto Sans and Noto Sans Mono are used site-wide. The self-hosted General Sans font was removed in the dark redesign.
- **Scroll motion by data attribute.** `RevealScope` is the only place scroll-linked GSAP tweens are created. Pages mark elements with the attributes in `lib/reveal.ts` instead of writing their own `useGSAP` blocks.
- **Legal pages are drafts.** `/terms` and `/privacy` render from `lib/content/legal.ts`. Bracketed text is a placeholder for counsel; remove `LEGAL_DRAFT_NOTICE` once reviewed.
- **Ventures and sub-brands are array-based.** `lib/ventures.ts` and `lib/subBrands.ts` must never collapse to a single object, regardless of how many entries exist, so adding a venture is a one-line change with no other code touched.
- **All form email goes through one helper.** Every form's server action calls `sendInquiryEmail` (`lib/resend.ts`) rather than calling the Resend SDK directly, so the send call and error handling live in one place.
- **Scroll restoration is set to manual.** `app/layout.tsx` sets `history.scrollRestoration = "manual"` in a blocking inline script so a reload always starts at the top, since Lenis otherwise adopts whatever scroll position the browser tries to restore before it mounts.
- **No dedicated shop route.** "Shop" CTAs on the ClickIT page route to `/grinbuck3d/clickit/quote`. There is no separate `/grinbuck3d/clickit/shop` page.
- **Inline styles over utility classes.** Layout and animation-relevant geometry stay co-located with the component that owns them. Tailwind is used mainly for the `@theme` token block in `app/globals.css` and a few responsive overrides.

---

## Branch and PR Rules

- `main` is protected. No direct pushes.
- Each issue gets its own branch off current `main`, named `IssueN_description` (for example, `Issue3_add_founder_images`).
- Merge to `main` via PR only.
- The long-lived `core-implementation` branch is retired and deleted. Do not branch from it or reference it going forward.

---

## Notes

- `.env.example` documents the required `RESEND_API_KEY`. The app builds without it, but form sends will fail.
- `package.json` has no dedicated `typecheck` script; `pnpm tsc --noEmit` is the direct equivalent.
- This repo has no `pnpm-workspace.yaml` and is not part of a monorepo. `grinbuck-platform` (a separate repo) is the actual pnpm workspace containing the `tabmonk` app.

---

*Last updated: November 30, 2026. Dark tech redesign across every route (issue #7), new /terms and /privacy pages, and README updated to match.*
