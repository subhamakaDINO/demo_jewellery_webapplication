# Cloudflare deployment — AURELIA

## Why the deploy failed

Cloudflare ran **`wrangler deploy`** (or OpenNext deploy) **without** first running:

```bash
opennextjs-cloudflare build
```

That build creates `.open-next/` (including the compiled OpenNext config). Without it you get:

> Could not find compiled Open Next config, did you run the build command?

## Fix in Cloudflare dashboard

Workers / Pages → your project → **Settings → Build**

Set exactly:

| Field | Value |
|---|---|
| **Build command** | `npx opennextjs-cloudflare build` |
| **Deploy command** | `npx opennextjs-cloudflare deploy` |
| **Non-production branch deploy** | `npx opennextjs-cloudflare upload` |
| **Root directory** | `/` (repo root) |
| **Node version** | `20` or higher |

Do **not** use:

- Build: `npm run build` alone (that only runs `next build`)
- Deploy: `npx wrangler deploy` alone (skips / assumes OpenNext output)

## Local deploy

```bash
npm install
npm run deploy
```

That runs OpenNext build + deploy in one step.

## Scripts

| Script | What it does |
|---|---|
| `npm run build` | Next.js build only (used internally by OpenNext) |
| `npm run build:cloudflare` | Full OpenNext Cloudflare adapter build → `.open-next/` |
| `npm run deploy` | OpenNext build + production deploy |
| `npm run upload` | OpenNext build + version upload (preview branches) |
| `npm run preview` | OpenNext build + local Workers preview |

## Env vars

Copy from `.env.example` into Cloudflare → Settings → Variables and Secrets.
