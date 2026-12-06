# BernBuild website

Marketing and download website for the BernBuild Android app.
*Measure accurately. Build confidently.*

Next.js (App Router), TypeScript (strict), Tailwind CSS v4, shadcn/ui-style components, Framer Motion, Lucide. No database, no authentication, no payments.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

| Command | Does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types + TypeScript |
| `npm run check` | All of lint, typecheck and build |

If `npm install` reports locked files, pause OneDrive sync or move the project out of OneDrive.

## Environment variables

All are optional locally. `NEXT_PUBLIC_*` values are baked in at build time, so **rebuild after changing them**.

| Variable | Purpose | When empty |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, social cards | `http://localhost:3000` (**set before launch**) |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Download buttons | Buttons lead to a "not yet listed" notice |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support address | `support@buildmetric.app` (as shown in the app) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4, including `download_click` events | No analytics |
| `NEXT_PUBLIC_SOCIAL_X`, `_LINKEDIN`, `_YOUTUBE`, `_INSTAGRAM` | Footer social links | Hidden |
| `NEXT_PUBLIC_FORMSPREE_URL` | Contact form address (Formspree) | The BernBuild form `mdeznewy` |
| `NEXT_PUBLIC_LEGAL_NAME`, `_LEGAL_ADDRESS`, `_GRIEVANCE_OFFICER`, `_COURT_CITY` | Policy pages (**set before launch**) | Hidden; courts "in India" |

## Where to change things

The site is in **English** (`/features`) and **Tamil** (`/ta/features`). All visible text lives in two files with the same shape:

- `dictionaries/en.ts`: English
- `dictionaries/ta.ts`: Tamil (TypeScript reports an error if a key is missing)

| To change | Edit |
| --- | --- |
| Any wording, in either language | `dictionaries/en.ts` and `dictionaries/ta.ts` |
| Which features appear, their order, icon, picture, "New" badge | `data/features.ts` (text: `features.items` in the dictionaries) |
| Calculators | `data/calculators.ts` (text: `calculators.items`, `calculators.civil`) |
| Prices and the Free/Pro table | `data/pricing.ts` (labels: `pricing` in the dictionaries) |
| Menus | `data/navigation.ts` |
| Page layouts (shared by both languages) | `components/pages/` |
| Colours, dark mode, type scale | `app/globals.css` |
| App screenshots | `public/screenshots/` |
| Splash screen length | `components/shared/SplashScreen.tsx` (`SHOW_MS`, `NAV_SHOW_MS`) |
| Floating "Powered by" button | `components/shared/FloatingPoweredBy.tsx` (text: `poweredBy.badge` in the dictionaries) |
| "First 3 months free" offer | `pricing.trial` in the dictionaries |
| Page width | `components/shared/Section.tsx` (`Container`) |
| Contact form address | `lib/constants.ts` or `NEXT_PUBLIC_FORMSPREE_URL` |
| "Powered by" partner | `lib/constants.ts` (`poweredBy`) |

To add a page: create it in `components/pages/`, then add a 4-line entry file in both `app/(en)/` and `app/ta/`, and add its path to `app/sitemap.ts`.

**Light/dark mode** follows the visitor's device until they use the sun/moon switch; their choice is saved in their browser.

## Deploy

The site is set up for **Cloudflare Workers** with the OpenNext adapter. Follow [docs/DEPLOYMENT-CLOUDFLARE.md](docs/DEPLOYMENT-CLOUDFLARE.md): dashboard settings, build variables, domain, checks and rollback.

```bash
npm run preview   # build for Cloudflare and run it locally at http://localhost:8787
npm run deploy    # build and deploy (after: npx wrangler login)
```

Another host that runs Next.js with a Node server also works (`npm ci && npm run build && npm start`, behind HTTPS).

After deploying: open `/sitemap.xml` and `/robots.txt` and check they show your domain, send a test message from `/contact`, and submit the sitemap in Google Search Console.

## Before launch

- [ ] Set `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_PLAY_STORE_URL` once the app is public.
- [ ] Confirm `support@buildmetric.app` receives mail.
- [ ] In Formspree, confirm the notification email, spam protection (reCAPTCHA) and allowed domain for the form.
- [ ] Send a test message from `/contact` on the live site.
- [ ] Serve the site over HTTPS only, and set `NEXT_PUBLIC_SITE_URL` to the `https://` address so HSTS is sent.
- [ ] Set the legal name, address, grievance officer and court city.
- [ ] Review of `/privacy`, `/terms` and `/content-rights` by an Indian lawyer; remove the "Draft" notice in `components/shared/LegalPage.tsx`.
- [ ] Confirm the product claims listed in [docs/TESTING.md](docs/TESTING.md#claims-to-confirm).
- [ ] If analytics is enabled, decide whether a cookie consent notice is needed.
- [ ] Replace the logo cropped from a screenshot with the original artwork.
- [ ] Replace the drawn illustrations (AR, level, floor plan, estimate) with real app captures.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for structure and conventions.
