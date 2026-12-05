# Deploying BernBuild to Cloudflare

The site runs on **Cloudflare Workers** through the OpenNext adapter (`@opennextjs/cloudflare`). Cloudflare Pages is not used: OpenNext targets Workers.

## What was added to the project

| File | Purpose |
| --- | --- |
| `wrangler.jsonc` | Worker settings: name, entry file, compatibility flags, static files, image resizing |
| `open-next.config.ts` | Adapter settings. Uses a read-only cache built from the static files, so no R2 or KV is needed |
| `.node-version` | Asks the Cloudflare build machine for Node 22 |
| `package.json` | New scripts `preview`, `deploy`, `upload`, `cf:build`; Node requirement raised to 22.12 (Wrangler needs it) |
| `.gitignore`, `eslint.config.mjs`, `tsconfig.json` | Ignore the generated `.open-next` and `.wrangler` folders |

`npm run dev`, `npm run build` and `npm start` work as before.

## Set up in the Cloudflare dashboard

1. **Workers & Pages → Create → Workers → Import a repository** and choose the GitHub repository. Cloudflare's GitHub app must be allowed to read it, which matters for private repositories.
2. **Worker name:** `bernbuild`. It must match `name` (and `services[0].service`) in `wrangler.jsonc`. If you use another name, change both.
3. **Build settings**

   | Setting | Value |
   | --- | --- |
   | Root directory | `/` |
   | Build command | `npx opennextjs-cloudflare build` |
   | Deploy command | `npx opennextjs-cloudflare deploy` |

4. **Build variables** (Settings → Build → Variables). The `NEXT_PUBLIC_` values are baked in during the build, so they must be build variables, and a change needs a new build.

   | Variable | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | Your real address, for example `https://bernbuild.com`. **Required**, otherwise the sitemap and canonical links say `localhost` |
   | `NEXT_PUBLIC_PLAY_STORE_URL` | When the app is live on Google Play |
   | `NEXT_PUBLIC_SUPPORT_EMAIL`, `NEXT_PUBLIC_GA_ID`, social links, legal details, `NEXT_PUBLIC_FORMSPREE_URL` | Optional; see `.env.example` |

5. **Custom domain:** Worker → Settings → Domains & Routes → Add custom domain. Use HTTPS only.

No secrets are needed.

## Troubleshooting

| Error in the build log | Cause and fix |
| --- | --- |
| `Could not find compiled Open Next config, did you run the build command?` | The build command is `npm run build` (a plain Next.js build). Set it to `npx opennextjs-cloudflare build`. Do **not** change the `build` script in package.json to the OpenNext command: OpenNext calls that script itself, so it would loop |
| `Fetching repository failed` | Cloudflare cannot read the repository. Check the Cloudflare GitHub app has access, and that the repository uses the standard SHA-1 format |
| `4 moderate severity vulnerabilities` during install | Comes from build tools inside the OpenNext adapter (terser). Build-time only. Do not run `npm audit fix --force`: it would downgrade the adapter to an incompatible version. Update the adapter when a fixed version is released |

## Test before deploying

```
npm run preview
```

Builds with the adapter and runs the site in Cloudflare's local engine at http://localhost:8787.

On Windows this prints a warning that OpenNext is not fully supported. The build and preview worked in testing; Cloudflare's own builders run Linux. To deploy from your computer instead of the dashboard, sign in with `npx wrangler login`, then `npm run deploy`.

## After the first deployment

- [ ] Open the pages and the contact form.
- [ ] `/sitemap.xml` and `/robots.txt` show your real address.
- [ ] `/walkplan` redirects to `/features#walkplan`.
- [ ] Send a test message through the form.
- [ ] Response headers include `content-security-policy` and, on HTTPS, `strict-transport-security`.
- [ ] Run Lighthouse on the live address.
- [ ] Add the site to Google Search Console.

## Rolling back

Worker → Deployments → choose an earlier version → Rollback. Or use the **upload** script (`npm run upload`), which creates a version without sending traffic to it, and promote it when ready.

## Limits and notes

- Pages with revalidation (ISR) would need an R2 bucket and a different `open-next.config.ts`. No page uses this today.
- Image resizing uses Cloudflare's Images binding, which has a monthly free allowance and may be billed beyond it. To avoid it, remove the `images` block in `wrangler.jsonc` and set `images: { unoptimized: true }` in `next.config.ts`.
- `/contact` runs on the Worker because it reads the `subject` from the link. Every other page is built ahead of time.
- Cloudflare builds from the GitHub repository, so the repository must be readable by Cloudflare. A SHA-256 repository may not be (see the project notes).

Documentation: [OpenNext for Cloudflare](https://opennext.js.org/cloudflare/get-started).
