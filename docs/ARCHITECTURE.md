# Architecture

## Product requirements

Job of the site: get the right person interested, show value, build trust, get them to download the app.

In scope: home, features (including WalkPlan), calculator catalogue, pricing, about, contact, privacy, terms, FAQ, download calls to action, calculator search and categories, SEO, analytics hook.

Out of scope for now: database, authentication, dashboards, payments, web calculator engine, blog, documentation, community, customer portal.

## Pages

`/` `/features` `/calculators` `/pricing` `/about` `/contact` `/privacy` `/terms`. The contact form posts directly from the browser to Formspree. It appears in the footer of every page (`components/layout/FooterContact.tsx`) and on the dedicated `/contact` page, where the footer copy is hidden.

WalkPlan is covered on `/features#walkplan`; `/walkplan` redirects there.

Desktop navigation: Home, Features, Pricing, About, Download App. The mobile menu adds Calculators. Contact and legal pages are in the footer.

## Structure

```
app/(en)/     English pages at /, /features …   (own root layout, lang="en")
app/ta/       Tamil pages at /ta, /ta/features … (own root layout, lang="ta")
app/          sitemap, robots, social image, icons, globals.css
components/   pages/ (shared page bodies) layout/ home/ calculators/ shared/ ui/
dictionaries/ en.ts, ta.ts (all text), small.ts (404/error text), types.ts
data/         structure only: features, calculators, pricing, navigation
lib/          i18n, constants, metadata, contact validation, head-scripts, rich text
```

Each route file in `app/(en)` and `app/ta` is a 4-line wrapper that renders the shared component from `components/pages` with a fixed language. There are no rewrites or middleware: every address maps directly to a file, which keeps static generation and Cloudflare deployment simple.

### Languages

- `lib/i18n.ts`: `localePath(lang, path)` builds links; `splitLocale` reads the language from a browser path.
- Every page sets `<html lang>`, a canonical address and `hreflang` alternates (en, ta, x-default). The sitemap lists both languages with alternates.
- The language switch links to the same page in the other language.
- Tamil uses Noto Sans Tamil (loaded only when Tamil glyphs appear) with larger line height and no negative letter spacing.
- The social share image is English only (the image renderer has no Tamil font).
- Tamil policy pages state that the English version prevails.

### Theme

Colours are CSS variables. `[data-theme="dark"]` redefines them; `--color-brand` is used for green text and borders so it can turn light green in dark mode. A script in `<head>` (`lib/head-scripts.ts`) applies the saved or device theme before the first paint. Without JavaScript, `prefers-color-scheme` applies.

## Data models

`types/calculator.ts` (`id`, `name`, `category`, `description`, `covers`, `exampleUse`, `icon`, `availableOn`, `status`) and `types/feature.ts` (`id`, `title`, `summary`, `description`, `benefits`, `useCases`, `note`, `icon`, `status`, `visual`). One record feeds the home page, catalogue and feature page.

## Design system

| Token | Value |
| --- | --- |
| primary / dark / light | `#173D32` `#0D2821` `#E8F0ED` |
| accent | `#F07832` |
| background / surface | `#FFFFFF` `#F7F8F7` |
| foreground / muted / border | `#17201D` `#5F6A66` `#E2E7E4` |
| graphite | `#343A40` |
| radius: button / card / hero | 12 / 20 / 28px |
| page width | up to 1680px (`Container` in `components/shared/Section.tsx`); text blocks keep their own narrower widths |

Two deliberate differences from the brief:

- **Muted** is `#5F6A66`, slightly darker than `#68736F`, for contrast on tinted surfaces.
- Orange buttons carry **dark** text, and small orange text uses `#A84A12`. White on `#F07832` fails WCAG AA.

Type (Inter): hero 40–64px, H1 36–56px, H2 30–44px, H3 24px, body 16–18px, small 13–14px.

Signature elements: engineering **dimension lines** (`DimensionLine`), a **blueprint grid** and **site contour lines** on dark sections.

Motion: a splash screen shows for 1.6 s when the site is opened and on every reload, but not when moving between pages through the menu (skippable by any tap or key, off for reduced motion, never hides content from search engines); a fixed "Powered by MSDIGIMARK" button sits in the bottom-right corner of every page; hero slides up on load; sections reveal on scroll (Framer Motion); linked cards lift 4px; the hero phone floats gently. All respect "reduce motion".

## Conventions

- Server components by default; `"use client"` only for menu, active nav, search, accordion, form, reveal and download tracking.
- Content lives in `data/`, not inside components.
- `components/ui/` follows the shadcn/ui pattern (`components.json` is set up for adding more).
- Custom Tailwind utilities must be registered in `lib/utils.ts`, or class merging can silently drop other classes.
- Illustrations are always captioned as illustrations.
- Never publish a screenshot showing a name, email or private project.

## Responsive

Mobile first. Breakpoints: 640, 768, 1024 (desktop navigation). Touch targets at least 40–44px. The screenshot strip scrolls sideways on small screens.

## SEO

Per-page title, description, canonical, Open Graph and Twitter card (`lib/metadata.ts`); generated social image; sitemap; robots; `SoftwareApplication` and `FAQPage` structured data.

## Security

| Layer | What is in place |
| --- | --- |
| SHA-256 file integrity | `experimental.sri` adds integrity hashes to script files (experimental in Next.js) |
| Contact form | Checked in the browser, sent directly to Formspree. Spam trap field. Spam filtering and rate limits are set in the Formspree dashboard |
| Browser policy | Content Security Policy allows connections only to this site, Formspree and (if enabled) Google Analytics |
| Browser policy | Content Security Policy, frame blocking, nosniff, referrer, permissions and opener policies; HSTS when the site URL is HTTPS |
| Server code | The site has no server-side API, so there is no custom endpoint to attack |

SHA-256 is a hash, not encryption. Traffic is encrypted by HTTPS/TLS, which the host provides.

Limits: the CSP allows inline scripts (needed by statically rendered Next.js pages). The form address is public, so anyone can post to it; abuse protection must be configured in Formspree.

## Image sources

Screenshots were cropped from real app captures (phone status and navigation bars removed). The home, calculators and projects screens (`*-screen.webp`, captured 5 December 2026) are used in the "Inside the app" section, the hero and some feature cards; the projects capture has a personal project card covered. These captures still show the app's old name, BuildMetric. The settings screen has the cloud backup section masked (see the claims list in `TESTING.md`). The app icon was cropped from the home screen capture.
