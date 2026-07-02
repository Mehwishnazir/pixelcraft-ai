# PixelCraft AI

AI-powered creative tools platform built with Next.js, Supabase, and Stripe.

## Features

- **Landing Page** — Hero, tool cards, stats, pricing preview, testimonials
- **6 AI Tools** — Background Remover (live), 5 coming soon tools
- **Authentication** — Email/password via Supabase Auth
- **Dashboard** — Profile, usage tracking, history
- **Pricing** — Free, Pro ($9.99/mo), Unlimited ($19.99/mo) with monthly/yearly toggle
- **Payments** — Stripe test mode checkout with webhook plan updates
- **Usage Limits** — Daily generation limits tracked in Supabase

## Tech Stack

- **Frontend:** Next.js 16 (App Router) + Tailwind CSS v4
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Payments:** Stripe (test mode)
- **Background Removal:** remove.bg API

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example file and fill in your keys:

```bash
cp .env.local.example .env.local
```

Required variables:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |
| `STRIPE_SECRET_KEY` | Stripe test secret key (`sk_test_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe test publishable key (`pk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `STRIPE_PRICE_PRO_MONTHLY` | Stripe Price ID for Pro monthly |
| `STRIPE_PRICE_PRO_YEARLY` | Stripe Price ID for Pro yearly |
| `STRIPE_PRICE_UNLIMITED_MONTHLY` | Stripe Price ID for Unlimited monthly |
| `STRIPE_PRICE_UNLIMITED_YEARLY` | Stripe Price ID for Unlimited yearly |
| `REMOVE_BG_API_KEY` | remove.bg API key |
| `NEXT_PUBLIC_APP_URL` | App URL (e.g. `http://localhost:3000`) |

### 3. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Enable **Email** provider under Authentication → Providers
4. Copy your project URL and keys to `.env.local`

### 4. Set Up Stripe (Test Mode)

1. Create products in [Stripe Dashboard](https://dashboard.stripe.com/test/products):
   - **Pro** — $9.99/month and $99.99/year
   - **Unlimited** — $19.99/month and $199.99/year
2. Copy the Price IDs to your `.env.local`
3. Set up webhook endpoint:
   - Local: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
   - Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

### 5. Set Up remove.bg

1. Sign up at [remove.bg/api](https://www.remove.bg/api)
2. Get your API key (free tier: 50 calls/month)
3. Add to `REMOVE_BG_API_KEY` in `.env.local`

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
pixelcraft-ai/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Landing page
│   │   ├── pricing/page.tsx            # Pricing page
│   │   ├── login/                      # Login page
│   │   ├── signup/                     # Signup page
│   │   ├── dashboard/                  # User dashboard
│   │   ├── tools/
│   │   │   ├── background-remover/     # Working tool
│   │   │   ├── image-generator/        # Coming soon
│   │   │   ├── upscaler/               # Coming soon
│   │   │   ├── art-generator/          # Coming soon
│   │   │   ├── logo-maker/             # Coming soon
│   │   │   └── face-swap/              # Coming soon
│   │   └── api/
│   │       ├── background-remover/     # remove.bg integration
│   │       └── stripe/
│   │           ├── checkout/           # Stripe checkout session
│   │           └── webhook/              # Plan update webhook
│   ├── components/                     # Shared UI components
│   ├── lib/                            # Utilities, Supabase, Stripe
│   └── types/                          # TypeScript types
├── supabase/
│   └── schema.sql                      # Database schema
├── .env.local.example
└── README.md
```

## What Works vs Coming Soon

| Feature | Status |
|---------|--------|
| Landing page | ✅ Live |
| Pricing page | ✅ Live |
| Login / Signup | ✅ Live (requires Supabase setup) |
| Dashboard | ✅ Live |
| Background Remover | ✅ Live (requires remove.bg API key) |
| Stripe Checkout | ✅ Live (requires Stripe test setup) |
| Image Generator | 🔜 Coming Soon |
| AI Upscaler | 🔜 Coming Soon |
| Art Generator | 🔜 Coming Soon |
| Logo Maker | 🔜 Coming Soon |
| Face Swap | 🔜 Coming Soon |

## Plan Limits

| Plan | Daily Limit | Price |
|------|-------------|-------|
| Free | 10 generations | $0 |
| Pro | 100 generations | $9.99/mo |
| Unlimited | Unlimited | $19.99/mo |

## Stripe Test Cards

Use these in test mode:

- **Success:** `4242 4242 4242 4242`
- **Decline:** `4000 0000 0000 0002`
- Any future expiry date and any CVC

## License

Private project — all rights reserved.
