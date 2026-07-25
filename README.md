# AURELIA — Luxury Jewellery Flagship

Crafted for Forever. A cinematic, production-ready luxury jewellery platform built with Next.js 15 and deployable to Cloudflare Pages.

Inspired by Cartier, Tiffany & Co., Rolex, and Awwwards-winning digital flagships.

---

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS 4** · ShadCN-style primitives · Lucide
- **Framer Motion** · **GSAP** · **Lenis** smooth scroll
- **React Three Fiber** · Three.js (hero diamond / ring)
- **Zustand** · TanStack Query · React Hook Form · Zod
- **Supabase** (Auth, Postgres, Storage, Realtime) — scaffolded
- **Stripe** · **Razorpay** · Apple Pay / Google Pay — payment scaffolds
- **Cloudflare** Pages · Turnstile · OpenNext · Wrangler

---

## Quick Start

```bash
# 1. Install
npm install

# 2. Environment
cp .env.example .env.local
# Fill Supabase / Stripe / Razorpay / Turnstile keys as needed

# 3. Develop
npm run dev
# → http://localhost:3000

# 4. Lint & build
npm run lint
npm run build
```

The app runs fully with mock product data out of the box. Supabase and payments are optional until configured.

---

## Cloudflare Pages / Workers

Deploy fails if Cloudflare only runs `wrangler deploy` without OpenNext build.

**Dashboard → Settings → Build**

| Field | Value |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Non-production deploy | `npx opennextjs-cloudflare upload` |

Local: `npm run deploy`

Full guide: [`docs/CLOUDFLARE.md`](docs/CLOUDFLARE.md)


---

## Project Structure

```
src/
  app/                 # Routes (landing, shop, account, admin, API)
  components/          # UI, layout, experience, 3D, dashboard, SEO
  features/            # Domain features (home, cart, products, forms…)
  hooks/
  lib/                 # Utils, constants, validations, supabase
  services/            # Products, payments
  store/               # Zustand (cart, wishlist, UI)
  types/
public/
styles/                # (tokens live in app/globals.css)
supabase/schema.sql    # Full Postgres schema + RLS
```

---

## Key Routes

| Path | Experience |
|---|---|
| `/` | Cinematic landing — 3D hero, collections, craftsmanship, film, testimonials |
| `/collections` · `/shop` | Browse & filter |
| `/products/[slug]` | Gallery, 360 placeholder, engraving, gift wrap |
| `/cart` · `/checkout` | Bag + multi-step secure checkout |
| `/wishlist` · `/compare` | Saved & compare |
| `/custom` | Bespoke jewellery request |
| `/appointment` | Private consultation booking |
| `/contact` · `/about` | Maison pages |
| `/account/*` | Customer dashboard |
| `/admin/*` | Atelier admin — orders, inventory, CMS, analytics |
| `/auth/login` | Email + Google (Supabase-ready) |

---

## Design System

| Token | Value |
|---|---|
| Background | `#0D0D0D` |
| Gold | `#D4AF37` |
| Champagne | `#F7F3EC` |
| Charcoal | `#1C1C1C` |
| Accent | `#C8A96A` |

Typography: **Cormorant Garamond** (Canela-like display), **Playfair Display**, **Inter**.

Experience layer: luxury preloader, custom cursor + mouse glow, magnetic CTAs, gold dust, Lenis scroll, scroll progress, glassmorphism navbar, page reveals.

---

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Create storage buckets: `jewellery-images` (public), `customer-uploads` (private).
4. Enable Email + Google auth providers.
5. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

Realtime is enabled for `orders` and `order_events` for live admin/customer updates.

---

## Payments

Scaffolds live in `src/services/payments.ts` and `src/app/api/orders/route.ts`.

1. Add Stripe / Razorpay keys to `.env.local`.
2. Install SDKs (`stripe`, `razorpay`) when going live.
3. Complete PaymentIntent / Razorpay Order creation in the order API.
4. Apple Pay / Google Pay ride on Stripe Payment Element / Razorpay wallets.

---

## Cloudflare Pages Deployment

This project uses **[@opennextjs/cloudflare](https://opennext.js.org/cloudflare)** for full Next.js App Router support on Cloudflare.

### One-time setup

1. Install Cloudflare CLI auth:
   ```bash
   npx wrangler login
   ```
2. Create a Pages / Workers project named `aurelia-jewellery` (matches `wrangler.jsonc`).
3. In the Cloudflare dashboard, set environment variables from `.env.example`.
4. Enable **Turnstile** and add site/secret keys.
5. (Optional) Bind R2 bucket `aurelia-assets` for media.

### Deploy

```bash
npm run deploy
```

This runs OpenNext build then `wrangler deploy`.

### CI (GitHub Actions sketch)

```yaml
- run: npm ci
- run: npm run build:opennext
- run: npx wrangler deploy
  env:
    CLOUDFLARE_API_TOKEN: ${{ secrets.CF_API_TOKEN }}
    CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CF_ACCOUNT_ID }}
```

### Compatibility

- Cloudflare Pages / Workers
- Edge CDN caching via Cloudflare
- Turnstile bot protection (`/api/turnstile`)
- Ready for Cloudflare Images + R2
- Cloudflare Analytics / Observability (`wrangler.jsonc`)

---

## SEO & Accessibility

- Dynamic `sitemap.xml` and `robots.txt`
- Open Graph / Twitter metadata
- Schema.org JSON-LD on home & products
- Semantic landmarks, keyboard-friendly controls
- Reduced-motion aware patterns; custom cursor disabled on touch

---

## Performance Notes

- Dynamic import for Three.js hero (no SSR cost on idle)
- `next/image` with AVIF/WebP
- Optimized package imports for Lucide
- Code-split routes via App Router
- Lazy section reveals via Framer Motion `useInView`

Target: Lighthouse Performance ≥ 95 on content pages (disable 3D on low-power via progressive enhancement if needed).

---

## Brand

**AURELIA** — Maison de Joaillerie  
*Crafted for Forever.*

---

## License

Private · All rights reserved.
