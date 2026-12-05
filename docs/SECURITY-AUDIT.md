# BernBuild website — security audit

**Date:** 1 December 2026
**Result:** no critical or high-severity issues found. Two medium and five low issues to address.

## Update — 3 December 2026

The contact form now sends directly from the browser to Formspree, and the site's own contact API and its server code were removed. Findings **M1, L1, L2 and L4 no longer apply**, because that code no longer exists. New points:

- The Formspree form address is public, so anyone can post to it. Turn on spam protection (reCAPTCHA), the allowed-domain setting and notification limits in the Formspree dashboard.
- Messages are now processed by a third party. The Privacy Policy has been updated to say so.
- The browser policy now allows connections to formspree.io.

**Update — 4 December 2026:** adding the Cloudflare adapter brought in 4 moderate advisories (terser, inside `@opennextjs/cloudflare`). They affect build tools only, not the running site; the check below that reported 0 vulnerabilities predates this. `npm audit fix --force` would install an incompatible old adapter, so wait for an adapter update.

The rest of this report was written before the change and is kept for the record.

## Scope

| Covered | Not covered |
| --- | --- |
| Website source, dependencies, production build | The BernBuild Android app and its cloud services |
| Live probes of a copy running on the developer's computer | Hosting, domain, DNS, TLS and email (not set up yet) |
| Contact form and its API | Independent penetration test |

This was an automated and code-level review by the AI assistant that also built the site, so it is not independent.

## Findings

### Medium

**M1. The message limit can be bypassed.** *(No longer applies: the site's own contact API was removed on 3 December.)*
Seven requests from one address were limited after five. Twelve requests that each claimed a different `X-Forwarded-For` address were all accepted. The limit trusts that header, and its memory is also wiped once 5,000 addresses are tracked.
*Risk:* spam flooding the inbox once a webhook is connected.
*Fix:* enable rate limiting at the hosting provider; read the client address only from a header the host sets itself; add a CAPTCHA if spam appears.

**M2. The browser policy allows inline scripts.**
The Content Security Policy includes `script-src 'unsafe-inline'`.
*Risk:* it would not stop injected inline script if an injection flaw were introduced later. None was found.
*Fix:* use per-request nonces. This makes every page render on demand, which costs speed and caching. Reasonable to accept while the site has no accounts or user content.

### Low

| # | Finding | Fix |
| --- | --- | --- |
| L1 *(removed)* | The API accepts a content type that merely *contains* `application/json` (for example `text/plain;application/json`). Requests from other websites are still refused by the origin check. | Compare the exact media type. |
| L2 *(removed)* | The whole request body is read before the 20 KB limit applies (an 8 MB body was read, then refused). | Check `Content-Length` and stop reading at the limit; set a limit at the host. |
| L3 | `.gitignore` covers `.env` and `.env*.local`, but not files such as `.env.production`, which could be committed with secrets. | Ignore `.env*` and keep `.env.example`. |
| L4 *(removed)* | The webhook address is not required to be HTTPS. | Refuse non-HTTPS addresses in production. |
| L5 | HTTPS enforcement (HSTS) is not active. It switches on only when `NEXT_PUBLIC_SITE_URL` starts with `https://` at build time. | Set it before the production build and redirect HTTP to HTTPS at the host. |

### Notes

- *(Removed with the contact API.)* Programs that send no `Origin` header can call the contact API. This is normal; the origin check only protects against other websites in a browser.
- SHA-256 integrity hashes are on 6 of 13 script tags, so integrity checking is partial.
- No `/.well-known/security.txt` for reporting vulnerabilities.
- No alerting or monitoring for abuse.
- *(Removed with the contact API.)* Whatever receives the webhook must verify the signature and timestamp, and treat message text as untrusted.
- The project folder is inside OneDrive, so a local `.env.local` would be copied to cloud storage.
- Git has no commits, so there is no history to detect or undo unwanted changes.

## Checks that passed

| Check | Result |
| --- | --- |
| `npm audit`, all and production dependencies | 0 known vulnerabilities |
| Secrets in source; server secret names in browser files | None found |
| `.env`, `.env.local`, `.git`, `package.json`, config files over HTTP | Not served (404) |
| Image optimiser fetching outside addresses | Refused |
| Script injection through `?subject=` | Escaped |
| Redirect to an outside site through `/walkplan` | Stays on this site |
| Unused HTTP methods on the API | Refused (405) |
| Malformed and wrong-type input | Rejected (400 / 422) |
| Requests from another website, or `Origin: null` | Refused (403) |
| Error responses | Short codes only, no internal details |
| Security headers on pages, API and 404 | Present (except HSTS, see L5) |
| Source maps; photo metadata in published images | None |
| Third-party scripts on the home page | None (analytics is off) |

## Suggested order

1. Now: L3 (`.gitignore`). L1, L2 and L4 were removed with the contact API.
2. At deployment: L5 (HTTPS), and Formspree spam protection in place of M1.
3. Later, if the site gains accounts or user content: M2.

## Before relying on this

Re-run after deployment against the real domain, including a TLS and headers scan. The Android app handles sign-in, backups and payments, and needs its own audit.
