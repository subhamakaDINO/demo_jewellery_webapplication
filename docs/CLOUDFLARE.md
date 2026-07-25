# Cloudflare deployment — AURELIA

## Root cause of the error

```
ERROR Could not find compiled Open Next config, did you run the build command?
```

Cloudflare’s default **Deploy command** is `npx wrangler deploy`. That expects
`.open-next/.build/open-next.config.edge.mjs` from an OpenNext build.

If **Build command** is only `next build` / `npm run build` (old), that file is never created.

## Fix (already in this repo)

`package.json` now uses:

```json
"build": "opennextjs-cloudflare build"
```

with `open-next.config.ts` setting `buildCommand: "npx next build"` so OpenNext
does not call `npm run build` recursively.

With Cloudflare defaults:

| Field | Value (default / recommended) |
|---|---|
| **Build command** | `npm run build` |
| **Deploy command** | `npx wrangler deploy` |
| **Non-production deploy** | `npx opennextjs-cloudflare upload` *(preferred)* or leave default |

Commit, push, and **Retry deployment**.

## Ideal Cloudflare settings (optional)

| Field | Value |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Non-production | `npx opennextjs-cloudflare upload` |
| Node.js version | `20`+ |

## Local

```bash
npm run build          # OpenNext → .open-next/
npm run deploy         # build + deploy
npm run preview        # local Workers preview
npm run build:next     # Next-only build (no Cloudflare adapter)
```

## Env vars

Copy from `.env.example` into Cloudflare → Settings → Variables and Secrets.
