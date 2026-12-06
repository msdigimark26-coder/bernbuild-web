# Testing report — 30 November 2026

Run against the local production build on Windows, in Microsoft Edge.

## Results

| Check | Result |
| --- | --- |
| ESLint | Pass |
| TypeScript (strict) | Pass |
| Production build | Pass |
| 9 pages at 320, 390, 768, 1024, 1440px | No horizontal overflow, console errors or broken images; one H1 each |
| 27 internal links and anchors | All resolve |
| axe accessibility scan (390 and 1440px) | No violations |
| Mobile menu, Escape, navigation | Pass |
| Calculator search, category filter, empty state, "Learn more" | Pass |
| FAQ, download button without store URL | Pass |
| Contact form validation, focus, error state, success state | Pass (success tested with a mocked reply) |
| Contact API: bad JSON / fields / type / size / honeypot (tested 1 December) | Superseded on 3 December: the API was removed and the form posts to Formspree |
| Dependency audit at install | 0 known vulnerabilities |

### Lighthouse (local, simulated)

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` mobile | 99–100 | 100 | 100 | 100 |
| `/features`, `/calculators`, `/pricing` mobile | 100 | 100 | 100 | 100 |
| `/` desktop | 100 | 100 | 100 | 100 |

Local figures leave out real network distance. Measure again after deployment.

## Issues found and fixed

1. Dark sections lost their green background, leaving white text on white (class merging). The automated scan did not catch it; visual review did.
2. Hero headline wrapped to three lines on desktop.
3. Mobile largest paint of 4.3s on the home page, now 0.9s.
4. Dimension lines collapsed beside long labels.
5. Walking path in the floor plan drawing crossed a room label.

## Update — 1 December 2026

Added feature copy, offline highlight, English/Tamil, three policy pages and security hardening. Lint, type check and build pass. At 320, 390 and 1440px, ten pages (all but 404) showed no overflow or console errors; axe found no violations at 390 and 1440px. Security headers, SHA-256 script integrity, webhook signature, cross-origin refusal (403) and rate limit (429 after 5) passed against a local test webhook. Lighthouse and the earlier interaction script were not re-run, so the figures above predate these changes. Not every script tag carries an integrity hash.

## Contact page update — 3 December 2026

New contact page with the form sending to Formspree. Tested with a simulated Formspree: success, rejection, server error, offline, spam-trap value, validation, sideways scroll at 320/390/768/1440px, accessibility scan, and a policy that allows only formspree.io. 27 checks passed. **No real message was sent** to the live form, so delivery to the inbox is untested.

## Other changes — 3 December 2026

| Change | Checked |
| --- | --- |
| Renamed BuildMetric to BernBuild; "Powered by MS Digital Marketing" in footer, home and About | 9 pages at 390 and 1440px: no old name in visible text, partner link correct, no layout or accessibility issues |
| Splash screen (once per session, skippable) | 15 checks passed: shows, ends by itself, remembered, skip by click and key, off for reduced motion and without JavaScript, content stays in the HTML |
| Contact form in the footer of every page | One form per page, none duplicated on `/contact`, sends to Formspree, no accessibility issues |
| Page speed after these changes | Lighthouse mobile 99–100 for performance; 100 for accessibility, best practices and SEO |

The Lighthouse figures in the first table were measured on 1 December, before these changes; the row above is the current result.

## Cloudflare readiness — 4 December 2026

Built with `opennextjs-cloudflare build` (succeeds on Windows) and run in Cloudflare's local engine (`wrangler dev`, port 8787). Checked: all 9 pages, sitemap, robots, icons, social image, redirect (308), 404s, image resizing, refusal of outside image addresses, security headers, SHA-256 script hashes (6 of 14), JSON-LD. Browser suites: splash 15/15, contact page 27/27, footer form 9/9 (one check flickered because the test looked too early; 12 of 12 repeat runs were correct), full-site regression clean. Lighthouse in the local engine: mobile 97–100 performance, desktop 99, accessibility/best practices/SEO 100.

**Not tested:** a real deployment to Cloudflare, the dashboard build, a custom domain, Cloudflare's Linux builder, the live Images binding, and whether the Cloudflare builder can read the project's GitHub repository.

## English/Tamil, dark mode and new features — 5 December 2026

| Check | Result |
| --- | --- |
| Lint, type check, production build | Pass (25 routes) |
| Cloudflare (OpenNext) build and local Cloudflare engine | Pass; full suite below passes there too |
| 18 pages (9 × 2 languages), redirects, 404s in both languages, sitemap (18 entries with alternates), html lang, canonical, hreflang | Pass |
| Light and dark, at 320/390/1440px, 16 pages: overflow, one h1, axe including colour contrast, console errors | Pass |
| Clipped text, 18 pages × 320/360/390/768px | None (after fixing the Tamil hero, header and capability strip) |
| Theme switch: device default, toggle, remembered, no-JavaScript dark | Pass |
| Language switch keeps the same page both ways; Tamil menus stay Tamil | Pass |
| Calculator search in Tamil with Tamil and English words | Pass |
| Tamil contact form validation and sending (simulated Formspree) | Pass |
| Splash in Tamil; earlier splash (15), footer form (9), contact (27) suites | Pass |

Lighthouse (local, simulated mobile): English 96–100 performance; Tamil 84–97 across runs, because Tamil text needs about twice the layout work. Visible loading time is the same in both (about 0.9–1.0 s). Accessibility, best practices and SEO: 100.

## Splash on every page, floating badge, 3 months free, wider layout — 6 December 2026

157 browser checks passed: splash on load of home, features, about, pricing, terms and a Tamil page; splash on moving between pages, ends by itself, skippable, page scrolls afterwards, none with reduce motion; floating badge visible and fixed while scrolling on 6 pages at 1886/390/320px in light and dark; "First 3 months free" on home and pricing in both languages; no sideways scroll; no console errors; axe clean on home and pricing (light and dark). No clipped text on 18 pages at 320–1886px.

## Splash change — 6 December 2026

The splash now shows when the site is opened and on every reload, and no longer when moving between pages through the menu. Checked: splash on first open and on reload, none after menu navigation, skippable, none with reduce motion.

## Not tested

- Real iPhone, Android or Safari/Firefox browsers.
- Screen reader walkthrough.
- Delivery of a real message to the Formspree inbox (tests used a simulated Formspree).
- A real Play Store URL or Analytics property.
- A deployed environment.

## Claims to confirm

| Claim on the site | Source | Question |
| --- | --- | --- |
| Name "WalkPlan" | Brief | The app currently says **BuildMetric FloorPlan™**. Which is correct? |
| Pro unlocks Cloud Backup, sync, Document Library | App settings and projects screens | The app also labels Google Drive backup "Free & Private". Which tier is backup? |
| Free tier includes calculators and offline project folders | Screens captured on a Free account | Correct? Are WalkPlan, AR and PDF export free or Pro? (not listed in the comparison) |
| Subscriptions bill and cancel through Google Play, with auto-renewal | Assumed from "Android subscription" | Confirm the billing method. |
| PDF estimate export | Brief | No screenshot of it was available. |
| WalkPlan workflow and highlights | Brief | Confirm all are released. |
| AR, level, converters, media hub, rates, wastage defaults | App screenshots (version 1.0.3) | Still current? |
| Android app | App screenshots | — |
| Available in English and Tamil | Product owner | The settings capture shows English (International) |
| Policy statements: Google sign-in data, Google Drive backup, Google Play payments, no sale of data | App screenshots and assumption | Does the app also use analytics, crash reporting or ads SDKs? If so, the privacy policy must say so. |
| Compass: shows north and bearing in degrees | Feature name only | Confirm what the app shows |
| Site Map: locate a site, help the team reach it | Feature name only | Confirm what the map does (saving sites? sharing?) and whether it works offline |
| Google Cloud Backup: projects, estimates, rates and PDFs; restore on a new phone | Earlier app screen (Google Drive backup) + feature name | Is it Google Drive or Google Cloud Storage run by BernBuild? Free or Pro? The privacy policy depends on the answer |
| Pro: first 3 months free for new subscribers | Product owner (6 December) | Is the trial set up in Google Play for both plans? Does it apply only once per Google account? |
| Tamil translation of the whole site | Written by the AI assistant | Review by a fluent Tamil speaker, especially the policy pages |
| Roadmap ideas on `/about` | Roadmap PDF | Happy to publish these? |
| Example uses, benefits, "Why" and "Problems it solves" copy | Written for this site | Read and approve. |

## Calculator catalogue update

37 calculators and tools listed (13 quantity and tools, 24 Civil Pro) plus 4 marked "Coming soon". Lint, type check, build, search, group filters, layout at 320/390/1440px and axe (390/1440px) passed on `/calculators`, `/`, `/pricing`, `/about` and `/features`.

To confirm: the new calculators come from the product owner's list, not from app screenshots. Is "Civil Pro" free or part of BernBuild Pro? The app inventory reports 15 existing routes but only 13 were named; the other two are not listed. "100+ calculators and formulas" is stated as an aim with no date.
