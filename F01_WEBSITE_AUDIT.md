# F-01.1B — Bern Build Website Audit

## 1. Executive summary

The Bern Build website is a Next.js App Router marketing and legal-information frontend deployed through the OpenNext Cloudflare Worker adapter. It currently has no database, authentication system, custom API route, server-side Firebase integration, or account-deletion workflow.

A public Privacy Policy exists at `/privacy` and a Tamil counterpart exists at `/ta/privacy`. It covers general app and website data handling, third-party services, consent, retention at a general level, user rights, children, and contact/grievance channels. The policy is visibly marked as a draft, and it does not provide an account-deletion page or instructions for a deletion request. It also does not name a retention schedule or a tested deletion mechanism.

The proposed `/privacy-policy` and `/delete-account` URLs do not currently exist. The existing policy route is `/privacy` (and `/ta/privacy`). The source documentation identifies `bernbuild.com` as the intended production address, but the audit cannot confirm live DNS, routing, TLS, or the current production domain from source files alone.

There is no implementation capable of securely receiving and fulfilling account-deletion requests. Email is not used for account ownership verification, and the form infrastructure present on the site only sends general contact messages to Formspree. A minimum secure backend with identity verification and Firebase Admin privileges is required.

## 2. Repository baseline

- Repository path: `/Users/britto/Documents/bernbuild-web-main`
- Git metadata: No `.git` directory is present in the audited workspace.
- Git branch: unavailable.
- HEAD commit: unavailable.
- `git status --short`: unavailable because the directory is not a Git worktree.
- Existing uncommitted changes: cannot be determined without Git metadata. No source changes were made during this audit.
- Framework: Next.js 16.4.6, as declared in `package.json`.
- React: 19.3.1.
- Language: TypeScript/TSX, strict TypeScript configuration indicated by the project setup.
- Package manager: npm; `package-lock.json` is present.
- Node requirement: Node.js 22.12 or newer.
- Build scripts:
  - `npm run dev`
  - `npm run build`
  - `npm start`
  - `npm run lint`
  - `npm run typecheck`
  - `npm run check`
  - `npm run cf:build`
  - `npm run preview`
  - `npm run deploy`
  - `npm run upload`
- Primary entry points:
  - English route wrappers in `app/(en)/`
  - Tamil route wrappers in `app/ta/`
  - Shared page components in `components/pages/`
  - Shared dictionaries in `dictionaries/en.ts` and `dictionaries/ta.ts`

Source: `package.json:1-42`, `README.md:1-20`, directory listing of `app/`.

## 3. Framework and architecture

### Routing

The site uses the Next.js App Router. English pages and Tamil pages are route wrappers backed by shared page components and dictionaries:

- English: `app/(en)/privacy/page.tsx`
- Tamil: `app/ta/privacy/page.tsx`
- Existing legal paths: `/privacy`, `/terms`, `/content-rights`
- Tamil equivalents use `/ta/...`

The sitemap includes `/privacy` and `/ta/privacy` and does not include `/privacy-policy` or `/delete-account`. Source: `app/sitemap.ts:4-14`, `app/(en)/privacy/page.tsx:1-6`, `app/ta/privacy/page.tsx:1-6`.

There are no Next.js route handlers, middleware, rewrites, or API routes in the source tree. Source: `docs/ARCHITECTURE.md:13-38`.

### Components and layouts

Shared layouts and legal rendering are implemented in:

- `components/pages/LegalPages.tsx`
- `components/shared/LegalPage.tsx`
- `components/layout/RootShell.tsx`

### Forms

The only implemented form is the contact form. It performs browser-side validation and POSTs directly to Formspree. It is not an application account service. Source: `components/shared/ContactForm.tsx:39-112`, `lib/contact.ts:1-34`, `lib/constants.ts:19-22`.

### Backend architecture

The architecture is a static/prerendered frontend delivered through a Cloudflare Worker adapter. It has no custom server-side API and no database connection. `open-next.config.ts` explicitly uses a read-only cache and states that no R2 or KV is needed. Source: `open-next.config.ts:1-9`, `docs/ARCHITECTURE.md:95-102`.

### Deployment classification

Classification: **static frontend with an OpenNext Cloudflare runtime shell**. It is not a full-stack application and is not currently connected to an application backend. The Cloudflare Worker can theoretically serve server-side routes, but no such routes exist in this repository.

## 4. Domain and hosting configuration

- Hosting architecture: Cloudflare Workers through `@opennextjs/cloudflare`; Cloudflare Pages is explicitly not used.
- Worker name: `bernbuild-web` in source; deployment documentation instructs aligning this with the dashboard Worker name.
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Output assets: `.open-next/assets`
- Worker entry: `.open-next/worker.js`
- Custom domain: configured outside source, by adding a domain in the Cloudflare Worker dashboard.
- Redirects: `/walkplan` to `/features#walkplan`, and `/ta/walkplan` to `/ta/features#walkplan`.
- Rewrites: none found.
- API routes: none found.
- Server functions: none found.
- Cache: static-assets incremental cache; no R2 or KV.
- HTTPS: added as HSTS and CSP `upgrade-insecure-requests` only when `NEXT_PUBLIC_SITE_URL` starts with `https://`.
- Environment variable names: documented in `.env.example`; values were not inspected or reported.
- Backend endpoint: only the public Formspree contact endpoint is configured.

Source: `wrangler.jsonc:1-25`, `open-next.config.ts:1-9`, `next.config.ts:1-38`, `docs/DEPLOYMENT-CLOUDFLARE.md:1-35`.

### Production domain

Source documentation states that `https://bernbuild.com` is the example real address and should be set as `NEXT_PUBLIC_SITE_URL`. This is an intended or documented domain, not proof of the live deployment. The live DNS, custom-domain binding, and redirects could not be verified from repository source because live Cloudflare and DNS configuration are external.

### Proposed URLs

- `https://bernbuild.com/privacy-policy`: not present. The existing route is `/privacy`, so this URL would require a new route or redirect.
- `https://bernbuild.com/delete-account`: not present. It would require a new route and a secure backend.
- Both URL names can be supported by Next.js/App Router and Cloudflare without changing the architecture, but the proposed deletion workflow cannot be made secure in static frontend-only code.

## 5. Existing Privacy Policy

### Current route

- English: `/privacy`
- Tamil: `/ta/privacy`
- The English and Tamil pages share `components/shared/LegalPage.tsx`.
- `/ta/privacy` explicitly treats the English version as prevailing in the translation note.

Source: `app/(en)/privacy/page.tsx:1-6`, `app/ta/privacy/page.tsx:1-6`, `components/pages/LegalPages.tsx:1-20`.

### Existing content

The English policy covers:

- Contact form and email data
- Google account sign-in name, email and profile picture
- App projects, estimates, plans, measurements and media
- Google Play subscription data
- Technical hosting logs
- Purpose/use
- Consent and withdrawal
- Offline and cloud features
- Camera, sensors, location and media permissions
- Cookies and analytics
- Sharing with service providers
- Links to third-party websites
- Security and general retention
- User rights
- Children
- Policy changes

Source: `dictionaries/en.ts:594-706`.

The Tamil policy contains a corresponding translation; no equivalent `/ta/delete-account` page exists.

### Disclosure gaps and potential inconsistencies

The following items require product/legal confirmation rather than assumptions:

- The policy states that cloud storage is linked to the user's Google account, but `docs/TESTING.md:114` explicitly asks whether it is Google Drive or Google Cloud Storage operated by BernBuild.
- The policy states that personal data is kept only as long as needed or as law requires, but no concrete retention schedule or deletion SLA is provided.
- It gives general rights and a general request route through the support email, but not a dedicated account-deletion procedure or verification process.
- It states that a parent or guardian may exercise rights for minors and that users can record a person who may act if incapacitated or deceased, but operational processes are not described.
- The policy is visibly labelled “Draft” by `components/shared/LegalPage.tsx:27-29`.
- Legal name, address, grievance officer, and court city are optional environment values and may be absent from the live page. The policy can therefore appear without some operator details.
- Source evidence is insufficient to confirm whether analytics, crash reporting, ads, or additional SDK data collection occurs in the separate app.

## 6. Existing account deletion functionality

No account-deletion functionality exists in the repository.

Specifically absent:

- `/delete-account` page
- `/privacy-policy` route alias
- Deletion form
- Account identity verification
- Firebase Authentication integration
- Firebase Admin SDK integration
- Request status tracking
- Confirmation/cancellation flow
- Deletion audit record
- Retry processing
- Rate limiting for deletion requests
- Abuse prevention beyond Formspree configuration

The contact form could send a deletion request as a message if copied or repurposed, but that would not prove account ownership and would not trigger deletion. It is unsuitable for this purpose. Source: `components/shared/ContactForm.tsx:39-112`.

## 7. Backend/API capabilities

The project has no custom API route, server-side handler, or backend service in source.

Evidence:

- No `app/api/**/route.ts` or route handlers found.
- No Next.js `NextRequest`/`NextResponse` usage found.
- `docs/ARCHITECTURE.md:95-102` states that the site has no server-side API.
- `open-next.config.ts` states no R2 or KV is needed.
- `robots.ts` disallows `/api/`, which is consistent with no application API.

The existing Formspree integration is external and browser-initiated. It has client-side field validation, a honeypot, and provider-managed spam controls, but it provides no privileged identity or deletion operations.

## 8. Firebase integration

No Firebase integration exists in the website repository.

Evidence:

- `package.json` contains no Firebase or firebase-admin dependency.
- No Firebase, Firebase Auth, Firestore, Firebase Storage, or Admin SDK imports or initialization were found.
- No service-account or private-key configuration was found.
- No serverless deletion function exists.
- No privileged backend exists that could enumerate or delete users/data.

The privacy policy does refer to Google sign-in and Google cloud storage conceptually, but these statements are app disclosures and do not constitute website Firebase integration.

Privileged operations that require a backend include:

- Verifying an ownership claim using authenticated Firebase Identity Platform credentials or a verified passwordless/verification process
- Revoking refresh tokens
- Calling the Firebase Admin `deleteUser(uid)` operation
- Deleting or anonymizing app data across Firestore/Realtime Database/Storage
- Enforcing authorization, rate limits, audit records, and idempotency

## 9. Security assessment

### Existing security controls

- CSP, `X-Content-Type-Options`, frame blocking, referrer policy, permissions policy, and opener policy.
- HSTS and `upgrade-insecure-requests` when `NEXT_PUBLIC_SITE_URL` is HTTPS.
- Browser-side contact form validation and limits.
- Spam honeypot field.
- Formspree response/error handling.
- No custom backend endpoints to attack.
- Public Formspree and public contact endpoint by design.

Source: `next.config.ts:3-38`, `lib/contact.ts:1-34`, `components/shared/ContactForm.tsx:39-112`.

### Account deletion security

No account-deletion controls exist. Before one is implemented, the backend must enforce:

- Authenticated identity verification, not trust in a user-supplied email or UID
- Explicit deletion confirmation
- Server-side authorization
- CSRF protection for authenticated browser actions
- Rate limiting and abuse detection
- Provider-issued session/token verification
- Idempotent request creation
- Safe status codes and non-disclosing public responses
- Signed/audited backend logs
- Secret/service-account storage outside browser and source code
- TLS and HTTPS-only operation
- Retry and partial-failure handling
- User-visible confirmation and a support escalation path

No deletion logic can be responsibly implemented from the current frontend alone.

## 10. External deletion workflow feasibility

The website can host a deletion page, but it cannot currently initiate or complete deletion safely.

A feasible future workflow is:

1. User opens `/delete-account`.
2. User chooses a verification method.
3. The backend starts a short-lived, signed verification flow.
4. Firebase or an approved identity provider verifies account ownership.
5. The user sees the account that will be deleted and explicitly confirms.
6. The backend validates the session, origin, request state, and confirmation.
7. The backend creates an audit/request record.
8. Privileged backend logic revokes credentials, deletes Firebase Auth identity, and removes or schedules removal of associated app data.
9. Status and completion are communicated without exposing internal identifiers or unrelated account data.

Email alone is insufficient. Suitable options must be chosen and implemented with Firebase Authentication and the app's existing sign-in model.

Guest users or users who have no account:

- Should receive an explanation that guest/on-device data may be deleted locally or that no server account exists.
- The website should not collect them into an account-deletion process without evidence.

Users who can no longer sign in:

- Require a separate recovery path, such as Firebase account recovery, support-assisted identity proofing, or an externally verified email/phone flow.
- A support flow must not accept a UID or email and delete data solely because the requester supplied them.
- Recovery and deletion should use the strongest available verification appropriate to the account and data risk.

## 11. Cross-project integration requirements

The separate Flutter app should link to the website's public pages:

- Privacy Policy: `/privacy` for English and `/ta/privacy` for Tamil
- Account deletion: `/delete-account` once it exists
- The mobile app should use canonical HTTPS URLs and not rely on locale or environment-specific hostnames
- The mobile app may prefill only non-sensitive fields; it must not send or cache deletion secrets

The website and app must coordinate:

- Final Firebase project and user-ID model
- Whether deletion is immediate or staged
- Which Firestore collections, Realtime Database nodes, Firebase Storage paths, backups, analytics records, and third-party records are in scope
- Firebase Auth deletion and token revocation behavior
- Whether cloud backup is Google Drive, Firebase-backed, or another provider
- Status communication in-app and by email
- Retention periods for audit, fraud, billing, and legal records
- Recovery behavior and support escalation

The Flutter app can link to deletion instructions, but it should not directly expose privileged Firebase Admin credentials or deletion endpoints. Any deletion that removes server-side account data must be authorized and executed by a secure backend.

## 12. Risk register

| Finding ID | Severity | Source file/path | Component/function/configuration | Line(s) | Actual behaviour | Expected behaviour | Evidence | Recommended correction | Dependencies |
|---|---|---|---|---|---|---|---|---|---|
| F01-H-001 | HIGH | Repository-wide; `app/`, `package.json`, `docs/ARCHITECTURE.md` | Routes, package dependencies, backend | App routes; package lines 1-42; architecture lines 95-102 | No external deletion page or deletion workflow exists. | A public, accessible deletion page and secure workflow must exist for Google Play external deletion requirements. | No `/delete-account` route or deletion form; no custom API. | Create the page and route only after a verified backend design is approved. | Product owner, privacy counsel, Firebase project access, app sign-in model |
| F01-H-002 | HIGH | `dictionaries/en.ts`, `dictionaries/ta.ts`, `components/shared/LegalPage.tsx` | Privacy policy and rights text | English 594-706; Tamil 609-730; LegalPage 27-29 | Policy gives a general erase-right but has no deletion URL, process, verification, or status/SLA. | The policy should name the current deletion method and direct users to a secure deletion page. | The policy says users may ask for erasure, but no deletion route or instructions exist. | Add accurate deletion instructions and a link only after workflow is live. | F01-H-001, legal review |
| F01-H-003 | HIGH | `package.json`, `app/`, `lib/`, `open-next.config.ts` | Firebase/Admin/backend | package 17-39; open-next 1-9 | No Firebase Admin SDK or privileged backend is present. | Deleting Auth users and associated server data requires privileged, authorized backend operations. | No Firebase dependencies or route handlers exist. | Implement a dedicated identity-verified backend outside browser code. | Firebase project, data inventory, Cloudflare or other backend design |
| F01-M-001 | MEDIUM | `app/sitemap.ts`, `docs/DEPLOYMENT-CLOUDFLARE.md` | Public routes/domain | sitemap 4-14; deployment 33-35 | `/privacy-policy` and `/delete-account` are absent; existing policy is `/privacy`. | Final public URLs must be confirmed and the mobile app/policy should use the canonical routes. | Sitemap lists `/privacy`, not `/privacy-policy`; no deletion route exists. | Choose and document canonical privacy/deletion URLs; add redirects if compatibility is needed. | Domain/DNS confirmation, route implementation |
| F01-M-002 | MEDIUM | `components/shared/LegalPage.tsx`, dictionaries | Legal draft and operator details | LegalPage 27-29; constants 33-37 | Policy and legal details remain draft/optional. | Live launch should have reviewed policy text and complete operator/grievance details. | The UI renders a draft notice and hides missing legal details. | Complete legal review and set verified deployment values. | Legal counsel, deployment configuration |
| F01-M-003 | MEDIUM | `dictionaries/en.ts`, `dictionaries/ta.ts`, `docs/TESTING.md` | Privacy disclosures/data inventory | English 606-670; Tamil 622-671; testing 111-115 | Data practice details depend on app/cloud/analytics architecture not available in this repository. | Disclosures must match implemented app and backend behavior. | Google sign-in, cloud backup, analytics and third-party details are not fully verified. | Create a cross-project data inventory and update disclosures precisely. | Flutter app audit, Firebase/Google service inventory |
| F01-M-004 | MEDIUM | `components/shared/ContactForm.tsx`, `lib/contact.ts`, `lib/constants.ts` | Formspree contact form | ContactForm 39-112; contact 1-34; constants 19-22 | General form validates locally and sends to a public third party. | Deletion requests need server-side identity verification and status management. | Reusing this form would not prove ownership or execute deletion. | Do not use the contact form as the deletion mechanism. | Secure backend design |
| F01-L-001 | LOW | `dictionaries/en.ts`, `dictionaries/ta.ts` | Policy retention and children text | English 670-706; Tamil 684-720 | General retention and rights language lacks a deletion-specific procedure. | Provide concrete process and timelines once legal and operational behavior is defined. | Policy only states general retention and rights. | Add a retention table/SLA and deletion outcome text. | Legal review, backend implementation |
| F01-L-002 | LOW | `next.config.ts`, deployment docs | HTTPS enforcement | next.config 3-28; docs 50-53 | HSTS and HTTPS upgrade depend on build-time `NEXT_PUBLIC_SITE_URL`; external host redirects are not source-verifiable. | Production must enforce HTTPS and redirect HTTP. | Source implements HSTS only if the public URL begins with HTTPS. | Configure the confirmed domain and HTTPS redirect at Cloudflare. | Domain/DNS/Cloudflare access |

No CRITICAL findings were established. There is no present unsafe deletion capability, but the absence of a deletion workflow is a high-severity compliance gap.

## 13. Unresolved questions

1. What is the actual live production domain and Cloudflare custom-domain configuration?
2. Should the canonical Privacy Policy URL remain `/privacy` or become `/privacy-policy`? Are redirects needed?
3. What exact Firebase project and Authentication providers does the app use?
4. Which Firebase/Google identity method is available for users who can no longer sign in?
5. Which data stores hold account data: Firebase Auth, Firestore, Realtime Database, Firebase Storage, Google Drive, server logs, analytics, payments, or others?
6. What is the account data retention period and deletion SLA?
7. Which app actions require immediate deletion versus scheduled or asynchronous deletion?
8. Should guest users be able to request deletion, or should they be directed to local app reset?
9. How should status be communicated: email, in-app status, support ticket, or all of them?
10. What data can be retained for legal, security, fraud, and billing purposes after account deletion?
11. Which legal entity name, address, grievance officer, court city, and support mailbox are final?
12. Is Google Analytics or another analytics/crash service active in production?
13. Is `Google Cloud Backup` actually Firebase/Google Cloud Storage, Google Drive, or a separate implementation?
14. What Cloudflare or external backend is approved for Firebase Admin operations?
15. What abuse limits and verification recovery policy are acceptable for deletion requests?

## 14. Recommendations

1. Do not enable or advertise deletion until identity verification and privileged backend processing are implemented.
2. Keep `/privacy` unless a reviewed redirect/route plan is approved; add `/privacy-policy` only if it becomes an explicit canonical compatibility requirement.
3. Create `/delete-account` and `/ta/delete-account` only as part of a completed secure workflow.
4. Use Firebase Authentication-backed, server-side identity verification; never trust a supplied UID or email alone.
5. Add a minimal backend service with Firebase Admin privileges, request audit records, rate limits, CSRF protection, idempotency, retry handling, and safe status responses.
6. Inventory all app and Firebase data stores before implementing deletion, and include backups and third-party records in the design.
7. Update the Privacy Policy with the final deletion procedure, verification method, completion behavior, retention periods, and support escalation only after implementation and legal review.
8. Remove or replace the visible draft notice only after policy review and verified operator details.
9. Confirm the live domain and Cloudflare TLS/redirect configuration before using public deletion links in Google Play or the app.
10. Add the privacy and deletion URLs to the Flutter app with canonical HTTPS addresses; do not embed any service-account or Firebase Admin secret.
