# F-01.3 — Website & Cloudflare Pre-Implementation Validation

## 1. Executive summary

The website is suitable for adding an English and Tamil account-deletion portal. It uses Next.js 16 App Router pages, strict TypeScript, shared layouts, dictionaries, and the OpenNext Cloudflare Worker adapter. The existing architecture is a static/frontend-focused marketing site with no database, authentication, server API, or Firebase integration.

Firebase Web SDK integration is feasible, but no Firebase web app configuration or authentication UI exists in this repository. The future portal will need the public Firebase Web SDK configuration for project `buildmetric-cc25e`, enabled Email/Password and Google providers if those providers are in scope, and a client session obtained through Firebase Authentication.

The shared Cloud Functions account-deletion orchestrator must remain the authority for deletion. The website must obtain a Firebase ID token and call `deleteUserAccount` with Firebase callable authentication. It must require recent authentication, reauthenticate when Firebase reports `auth/requires-recent-login`, and never accept or send a privileged UID as authorization.

The Cloudflare deployment can serve `/delete-account` and `/ta/delete-account` under the existing OpenNext/Worker architecture. No Cloudflare secrets are needed in the website for Admin operations. Public Firebase Web SDK configuration may be build variables, while service-account/Admin credentials must remain in Firebase/Cloud Functions infrastructure and must never enter `NEXT_PUBLIC_*`, Cloudflare browser bundles, source code, or this repository.

The production domain is not verified by source files. Documentation uses `https://bernbuild.com` only as an example [docs/DEPLOYMENT-CLOUDFLARE.md:33-35]. The actual custom domain, DNS, TLS, Cloudflare route, and HTTPS redirect must be confirmed externally.

No `.git` metadata is present, so version-control and rollback are not currently available in this repository. The safest immediate approach is to keep the existing work untouched and use a filesystem snapshot or approved external artifact until version control is established by the repository owner. Do not initialize Git as part of this audit.

## 2. Verified website architecture

- Framework: Next.js 16.4.6 and React 19.3.1 [package.json:17-39].
- TypeScript: strict mode, ES2022 target, bundler module resolution, and `@/*` path mapping [tsconfig.json:2-25].
- Routing: Next.js App Router. English routes are in `app/(en)/`; Tamil routes are in `app/ta/`.
- Shared root shell: `components/layout/RootShell.tsx:1-49`, used by `app/(en)/layout.tsx:1-9` and `app/ta/layout.tsx:1-9`.
- Existing navigation: desktop/mobile components under `components/layout/`, and footer navigation under `data/navigation.ts:1-31`.
- Existing authentication components: none. The navbar contains language/theme/download controls only [components/layout/Navbar.tsx:1-30].
- Existing privacy routes:
  - `app/(en)/privacy/page.tsx:1-6`
  - `app/ta/privacy/page.tsx:1-6`
- Existing legal route composition:
  - `components/pages/LegalPages.tsx:1-20`
  - `components/shared/LegalPage.tsx:1-89`
- Existing data:
  - Marketing data in `data/`
  - English/Tamil text in `dictionaries/`
  - Form parsing in `lib/contact.ts`
- Existing backend: no database or custom API route. The architecture explicitly excludes database, authentication, dashboards, and payments [README.md:6-7], [docs/ARCHITECTURE.md:9].
- Existing form: browser-side Formspree contact form [components/shared/ContactForm.tsx:39-112].

The existing route pattern can support `/delete-account` and `/ta/delete-account` by adding route wrappers and shared deletion components. The RootShell, locale mapping, footer, sitemap, and dictionary structure are reusable.

## 3. Firebase Web SDK and authentication feasibility

### Current state

- No Firebase Web SDK dependency exists in `package.json:17-39`.
- No Firebase config or initialization exists in `lib/`, `app/`, or `components/`.
- No Firebase Authentication UI or sign-out/session handling exists.
- No Firestore or Firebase Storage browser access exists.
- No Firebase Admin SDK exists in the website repository.

Therefore, no existing Firebase web app configuration is known to be present in this repository.

### Public configuration

Firebase Web App configuration is public client configuration and normally includes the web app's project/app identifiers and API key. The API key is an identifier/routing credential for client SDK use, not an Admin credential. Authorization must still be enforced by Firebase Security Rules, provider configuration, authentication, and callable backend checks.

Firebase project `buildmetric-cc25e` can be identified as the backend project in the implementation design, but the actual Web App configuration values must come from Firebase project configuration. They must not be guessed or invented.

The likely future implementation uses public build variables or a client Firebase config module, for example:

- Firebase project ID
- Firebase web app ID
- Firebase API key
- Auth domain
- Optional messaging/storage buckets if the portal does not directly access them

No private key, service-account JSON, Admin SDK credential, refresh token, or server secret belongs in the website.

### Providers

Email/Password and Google authentication are feasible in Firebase Authentication when enabled for the project and the website domain is authorized. Confirmation is required:

- Whether Email/Password is enabled
- Whether Google sign-in is enabled
- Whether the app also uses another provider
- Whether the web Google sign-in client/domain configuration is complete
- Whether account linking or provider-specific reauthentication is required

Email alone must not be treated as ownership proof.

### Session and ID token flow

The future portal should:

1. Initialize Firebase Web SDK.
2. Observe `onAuthStateChanged`.
3. Let unauthenticated users sign in or reauthenticate.
4. Call `user.getIdToken(true)` immediately before deletion.
5. Invoke the Firebase callable Cloud Function `deleteUserAccount`.
6. Let the Firebase callable SDK attach the Firebase ID token.
7. Verify server-side UID and recent authentication from the authenticated token context.
8. Never rely on a UID or email supplied in a request body for identity.

Firebase ID tokens expire; the portal must handle session expiry, provider refresh, sign-out, and `auth/requires-recent-login`.

### CSP impact

`next.config.ts:5-28` currently allows only the existing Formspree and optional analytics connection hosts. Firebase Authentication and callable function hosts are not included. Future Firebase implementation will require a narrow, reviewed CSP update for the exact SDK and function hosts. The CSP must not use broad wildcards unless operationally necessary.

### Reuse

No authentication UI or session provider is available to reuse. Existing UI primitives and localization patterns can be reused:

- `components/ui/button.tsx`
- `components/ui/input.tsx`
- `dictionaries/en.ts`
- `dictionaries/ta.ts`
- `components/shared/LegalPage.tsx` layout patterns

## 4. Account-deletion portal architecture

### Routes

The following routes can be added:

- `/delete-account`
- `/ta/delete-account`

Both fit the existing root layout and locale convention in `lib/i18n.ts:11-21`. The sitemap should include both routes and alternates [app/sitemap.ts:4-14].

### Authentication states

The portal should have explicit states:

- Loading session
- Signed out
- Sign-in/reauthentication
- Authenticated but not recently authenticated
- Explicit confirmation required
- Deletion in progress
- Succeeded
- Partially failed/needs retry
- Permanently failed/recovery required

The UI should not display internal UIDs, account data, Firestore paths, service responses, or internal function errors.

### Identity and recent authentication

The portal must:

- Use a real Firebase-authenticated session.
- Require a fresh sign-in for sensitive deletion.
- Check the Firebase token's `auth_time` server-side or reauthenticate on Firebase's recent-login error.
- Reauthenticate with the active provider (password or Google).
- Derive UID server-side from the callable token context.
- Obtain explicit confirmation from the user after reauthentication.

Email in a form is not sufficient and should not be used as authorization.

### Callable invocation

The website should call shared backend callable `deleteUserAccount`. The Cloud Function should:

- Revalidate authenticated context.
- Confirm recent authentication.
- Accept no arbitrary UID in place of the authenticated UID.
- Apply idempotency so repeated calls do not delete unrelated state twice.
- Execute the approved deletion orchestration.
- Anonymize rather than delete records that must be retained.
- Preserve local device data and Google Drive backups as required by the approved architecture.
- Return a controlled result or status code.

Cross-account deletion and duplicate requests are prevented server-side by authenticated UID derivation, recent-login enforcement, idempotency records, and authorization checks.

### Failure and recovery

The portal should distinguish:

- Invalid/expired session: return to sign-in.
- Requires recent login: reauthenticate.
- Duplicate/already completed: show completion status.
- Transient Cloud Function failure: allow safe retry.
- Partial external dependency failure: show retry/recovery status and do not claim full deletion.
- Permanent failure: provide the support/recovery route without exposing private operations.

Abuse prevention should include provider authentication, Cloud Functions/App Check if approved, rate limiting, retry limits, audit logging, and monitoring. Cloudflare rate limiting is only one layer; Firebase callable authorization remains mandatory.

## 5. Cloudflare deployment findings

### Deployment architecture

- Cloudflare Workers through OpenNext, not Cloudflare Pages [docs/DEPLOYMENT-CLOUDFLARE.md:1-5].
- Worker name in source: `bernbuild-web` [wrangler.jsonc:2-4].
- Worker entry: `.open-next/worker.js` [wrangler.jsonc:3].
- Static assets: `.open-next/assets` [wrangler.jsonc:8-11].
- No R2 or KV cache requirement [open-next.config.ts:3-9].
- Build script: `npm run cf:build` / `npx opennextjs-cloudflare build` [package.json:12-16].
- Preview/deploy scripts exist [package.json:14-16].
- Existing redirect: `/walkplan` and `/ta/walkplan` to features [next.config.ts:31-36].

### Route feasibility

Both deletion routes can be rendered through the existing App Router and OpenNext build. The portal should likely be a client component or a server component shell with a client authentication provider; no privileged work belongs in a route handler.

Cloudflare can serve the route without an R2/KV binding. Firebase callable requests go directly from the browser to Firebase/Google endpoints, subject to CSP and authorized domains.

### Production domain

The source does not contain a confirmed custom domain binding or DNS state. `https://bernbuild.com` appears as an example in deployment documentation [docs/DEPLOYMENT-CLOUDFLARE.md:33-35]. It must not be treated as verified.

Required external confirmations:

- Final production hostname
- Worker custom-domain binding
- DNS records
- HTTP-to-HTTPS redirect
- HSTS behavior
- Firebase Authorized Domains
- Google sign-in authorized origins/domains
- Cloudflare route ownership

### Environment variables

Existing environment variables are public `NEXT_PUBLIC_*` site settings [lib/constants.ts:1-35], [.env.example:1-24].

Future public Firebase Web SDK values may be build-time variables and are not secrets. They must be added only after approved Firebase project values are available.

No existing Cloudflare secret binding or private environment variable is configured for Firebase Admin credentials [wrangler.jsonc:1-25]. None should be added to the website. Admin credentials belong in Firebase Functions infrastructure.

### Security headers

`next.config.ts:3-28` sets CSP and security headers. It currently enables `upgrade-insecure-requests` and HSTS only when `NEXT_PUBLIC_SITE_URL` starts with `https://`. This is build configuration, not a substitute for Cloudflare DNS/TLS and redirect verification.

The future CSP must permit only required Firebase Authentication and callable hosts, plus the confirmed production origin. `script-src 'unsafe-inline'` remains an existing limitation noted in source security review [docs/SECURITY-AUDIT.md:36-40].

## 6. Privacy policy gaps

The existing policy is present in English and Tamil:

- English route: [app/(en)/privacy/page.tsx:1-6]
- Tamil route: [app/ta/privacy/page.tsx:1-6]
- Shared legal rendering: [components/shared/LegalPage.tsx:1-89]
- English text: [dictionaries/en.ts:594-706]
- Tamil text: [dictionaries/ta.ts:608-720]

The policy includes general app sign-in, app content, subscriptions, hosting logs, consent, cloud features, sharing, security, rights, and children disclosures [dictionaries/en.ts:602-706].

Missing or insufficient disclosures:

1. No account-deletion procedure or `/delete-account` link.
2. No explicit Firebase Authentication data disclosure for website and app sign-in.
3. No explicit Firebase Cloud Firestore disclosure.
4. No explicit Firebase Storage disclosure.
5. No disclosure that Google Play purchases are retained or that billing records are anonymized for approved retention.
6. No disclosure that support tickets are anonymized and minimum issue history is retained for a documented finite period.
7. No documented finite retention period for deletion audit/support records.
8. No clear account-deletion consequence for local device data.
9. No clear statement that Google Drive backups may survive account deletion unless separately deleted.
10. No recovery or contact procedure specific to account deletion.
11. No account-deletion status, partial failure, or retry disclosure.
12. No verified legal operator details or deletion contact if environment values are absent [lib/constants.ts:33-37].
13. No production-confirmed data inventory for analytics, crash reporting, or SDKs.

The policy is explicitly marked as a draft [components/shared/LegalPage.tsx:27-29]. It must not be treated as final until legal review and implementation data mapping are complete.

Retention durations, legal entity details, addresses, and support methods must remain unresolved until supplied by the project owner or qualified counsel; this report does not invent them.

## 7. Security findings with severity

| Severity | Finding | Evidence | Required correction |
|---|---|---|---|
| HIGH | No account-deletion route or authentication implementation exists | No route under `app/`; no Firebase dependency [package.json:17-39] | Implement a dedicated English/Tamil portal and Firebase-authenticated callable invocation |
| HIGH | No privileged deletion backend is present in this repository | No API routes or Firebase Admin dependencies; architecture has no server API [docs/ARCHITECTURE.md:91-102] | Use the shared Firebase callable orchestrator; keep Admin credentials outside the website |
| HIGH | CSP does not permit Firebase Authentication/callable traffic | [next.config.ts:5-28] | Add exact approved Firebase hosts before deployment and test all auth/callable flows |
| HIGH | Reauthentication behavior is not implemented | No auth/session code in repository | Require recent authentication and reauthenticate on Firebase's recent-login requirement |
| HIGH | Privacy policy lacks deletion and Firebase/retention disclosures | [dictionaries/en.ts:594-706], [dictionaries/ta.ts:608-720] | Complete implementation/data inventory and bilingual legal update |
| MEDIUM | No Firebase web configuration exists | No config or SDK package [package.json:17-39] | Obtain the public Web App configuration from Firebase project `buildmetric-cc25e`; do not invent values |
| MEDIUM | No provider enablement or authorized-domain verification exists | No auth code or external config in repository | Confirm Email/Password and Google providers, authorized domains, and OAuth origins |
| MEDIUM | No route in sitemap or footer navigation | [app/sitemap.ts:4-14], [data/navigation.ts:18-31] | Add deletion routes to sitemap and approved navigation/legal surfaces |
| MEDIUM | Production domain is unverified | Deployment docs use `bernbuild.com` only as an example [docs/DEPLOYMENT-CLOUDFLARE.md:33-35] | Verify DNS, custom domain, TLS, redirect, and Firebase authorized domains |
| MEDIUM | Existing contact form is unsuitable for deletion | [components/shared/ContactForm.tsx:39-112] | Do not use email or the Formspree form as ownership verification or deletion authorization |
| MEDIUM | No abuse/rate-limit/retry controls for deletion yet | No API/auth implementation; no custom backend | Implement callable authorization, App Check if approved, rate limits, idempotency, audit and monitoring |
| LOW | Existing policy is marked draft | [components/shared/LegalPage.tsx:27-29] | Complete legal review and remove draft notice only after approval |
| INFORMATIONAL | No existing auth components to reuse | [components/layout/Navbar.tsx:12-29] | Build only the deletion/session components needed; reuse UI primitives and locale helpers |
| INFORMATIONAL | Repository has no Git metadata | `.git` directory absent | Establish version control through repository owner before implementation; do not initialize in this audit |

## 8. Exact files likely to change

Future implementation would likely require:

- `package.json` — add Firebase Web SDK dependencies.
- `package-lock.json` — dependency lock updates.
- `.env.example` — document public Firebase Web App build variables; do not document private credentials.
- `next.config.ts` — add exact CSP entries for Firebase Auth and callable function hosts, subject to testing.
- `app/(en)/delete-account/page.tsx` — new English route.
- `app/ta/delete-account/page.tsx` — new Tamil route.
- `components/pages/DeleteAccountPage.tsx` — or an equivalent shared deletion page.
- New auth/session components under `components/shared/` or `components/auth/`.
- `lib/` — Firebase Web SDK initialization, session helpers, callable wrapper, and safe error mapping.
- `dictionaries/en.ts` — English account deletion UI and policy text.
- `dictionaries/ta.ts` — Tamil account deletion UI and policy text.
- `dictionaries/types.ts` — dictionary type additions for deletion text.
- `data/navigation.ts` — optional deletion/account-policy links.
- `components/layout/RootShell.tsx` — only if a global Firebase auth provider is required.
- `components/layout/Footer.tsx` or `components/shared/LegalPage.tsx` — deletion-policy link and recovery/contact discoverability.
- `app/sitemap.ts` — include deletion routes and alternates.
- `wrangler.jsonc` — only if approved bindings or routes become necessary; no Firebase Admin secret should be stored here.
- `open-next.config.ts` — no change expected for route rendering unless caching behavior changes.
- `docs/DEPLOYMENT-CLOUDFLARE.md` — record actual domain, Firebase authorized domains, build variables, and deployment verification.
- `dictionaries/en.ts` and `dictionaries/ta.ts` — finalize privacy policy disclosures.

Files that should not contain deletion credentials or privileged logic:

- `components/**`
- `app/**` browser-facing components
- `lib/constants.ts`
- `.env.example`
- `NEXT_PUBLIC_*` values

## 9. External dependencies and unresolved decisions

External dependencies:

- Firebase project `buildmetric-cc25e`
- Firebase Web App registration and public configuration
- Firebase Authentication provider enablement
- Firebase authorized domains and OAuth redirect origins
- Shared Cloud Functions callable `deleteUserAccount`
- Cloud Functions region and approved callable transport
- Cloud Function authentication and recent-login enforcement
- Firebase App Check decision
- Data inventory for Firestore and Firebase Storage
- Google Drive backup behavior
- Google Play billing/anonymization behavior
- Support-ticket retention/anonymization behavior
- Cloudflare custom domain and DNS
- Cloudflare TLS/redirect configuration
- Firebase/Google provider outage and retry behavior

Unresolved decisions:

1. Which identity providers are enabled and supported by the app.
2. Whether Firebase project `buildmetric-cc25e` has an existing Web App registration.
3. Whether public web config values are already available elsewhere outside this repository.
4. Whether Email/Password reauthentication or Google reauthentication is the primary recovery method.
5. How users who cannot sign in should recover ownership.
6. Whether App Check is required for the callable.
7. Exact Cloud Functions region/name and deployment mechanism.
8. Exact Firestore/Storage collections and paths affected.
9. Whether Google Drive backups and local device data survive deletion.
10. Exact billing and audit records that must be anonymized and retained.
11. Finite support-ticket retention period.
12. Final deletion success and partial-failure semantics.
13. Final production hostname.
14. Exact legal entity and contact details.

## 10. Recommended implementation sequence

1. Establish repository version control and obtain a baseline snapshot under the repository owner's control.
2. Confirm the final production domain and Cloudflare custom-domain configuration.
3. Confirm Firebase Web App configuration for project `buildmetric-cc25e` without exposing private credentials.
4. Confirm enabled authentication providers and authorized domains.
5. Define and validate the shared `deleteUserAccount` callable contract and recent-login checks.
6. Define the complete deletion data map, including Firestore, Storage, billing, audit, support, local data, and Google Drive behavior.
7. Add Firebase Web SDK and public build configuration.
8. Implement shared auth/session and reauthentication components.
9. Add `/delete-account` and `/ta/delete-account` with bilingual loading, sign-in, confirmation, success, retry, and failure states.
10. Update CSP and Cloudflare build configuration if needed.
11. Update the sitemap and approved navigation/legal links.
12. Update English and Tamil privacy disclosures after legal review.
13. Test against staging Firebase/Cloud Functions and staging Cloudflare deployment.
14. Confirm production DNS/TLS and production Firebase authorized domains.
15. Deploy and verify public routes and the deletion workflow end-to-end.

## 11. Testing and deployment strategy

### Readiness tests

- `/delete-account` renders in English.
- `/ta/delete-account` renders in Tamil.
- Locale switching preserves the correct route.
- Sitemap includes both routes and language alternates.
- Footer/privacy links point to final approved URLs.
- CSP permits Firebase auth and callable SDK traffic without permitting unrelated origins.

### Authentication tests

- Signed-out users see sign-in/recovery and cannot invoke deletion.
- Email/Password sign-in works if enabled.
- Google sign-in works if enabled.
- Session refresh, expiry, and provider reauthentication work.
- Recent authentication is enforced.
- Non-recent sessions are redirected to reauthentication.
- Supplied UID/email fields cannot delete a different account.

### Deletion callable tests

- Real authenticated UID is derived server-side.
- Duplicate calls are idempotent.
- Partial failure is reported safely and retried.
- Successful deletion revokes/invalidates authentication as designed.
- Local device data and Google Drive backups are preserved.
- Firestore/Storage data follows the approved deletion map.
- Billing/audit/support records are anonymized and retained only as approved.
- No internal UID, path, token, credential, or stack trace is returned to the browser.

### Abuse/security tests

- Unauthenticated callable invocation fails.
- Stale or forged tokens fail.
- High-frequency requests are limited.
- App Check behavior, if enabled, is enforced.
- CSRF and browser-origin protections are effective where relevant.
- CSP, HSTS, frame protection, and security headers remain present.
- Logout cannot leave an authenticated stale session.

### Deployment tests

- Verify the exact production hostname and HTTPS redirect.
- Verify the Cloudflare custom-domain route.
- Verify the Firebase authorized domain and OAuth redirect.
- Verify both localized routes in Cloudflare preview and production.
- Verify no private credentials appear in browser network payloads, bundles, source maps, or environment output.
- Verify rollback and old-route behavior before public Google Play links are updated.

## 12. Final readiness assessment

**Readiness:** **NOT READY for implementation approval to proceed based on this repository alone.**

The repository provides a clean App Router foundation and a compatible Cloudflare Worker deployment. English/Tamil route additions are feasible without restructuring the site.

Missing implementation prerequisites are:

- Firebase Web App configuration
- Confirmed authentication providers and authorized domains
- Shared callable backend and deletion contract
- Recent-login/reauthentication behavior
- Complete data deletion/anonymization map
- Final deletion route policy and recovery experience
- Cloudflare production domain and HTTPS confirmation
- Final bilingual privacy policy language
- Repository version-control baseline

The website should not be given Firebase Admin credentials or asked to perform privileged deletion in browser code. The safe readiness target is a public, localized frontend that authenticates a Firebase user, enforces explicit confirmation, submits a Firebase ID token through a callable, and delegates all privileged deletion to the shared Cloud Function orchestration.
