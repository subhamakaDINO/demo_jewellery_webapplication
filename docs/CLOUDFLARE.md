# Cloudflare Pages — AURELIA

## Prerequisites

- Node.js 20+
- Cloudflare account
- Wrangler authenticated (`npx wrangler login`)

## Environment variables

Set these in Cloudflare Pages → Settings → Environment variables (or via Wrangler secrets):

```
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
NEXT_PUBLIC_TURNSTILE_SITE_KEY
TURNSTILE_SECRET_KEY
```

## Local Cloudflare preview

```bash
npm run preview
```

## Production deploy

```bash
npm run deploy
```

Uses `@opennextjs/cloudflare` → builds into `.open-next/` → deploys via `wrangler.jsonc`.

## Pages dashboard (Git)

1. Connect this repository to Cloudflare Pages.
2. Build command: `npx opennextjs-cloudflare build`
3. Deploy command / output: follow OpenNext Cloudflare Pages docs (Worker entry `.open-next/worker.js`).
4. Compatibility flags: `nodejs_compat`

## Turnstile

1. Create a Turnstile widget in Cloudflare dashboard.
2. Add site key to `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
3. Verify tokens via `POST /api/turnstile`.

## R2 & Images

Bind an R2 bucket named `aurelia-assets` in `wrangler.jsonc` when ready for production media. Cloudflare Images can replace Unsplash URLs in `src/lib/constants.ts`.

## Analytics

Enable Web Analytics in the Cloudflare dashboard or set `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`.
