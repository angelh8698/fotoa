# Fotoa

A minimal, elegant landing page for Fotoa - an iOS app for creating elevated Instagram photo dumps with a film-inspired, low-fi aesthetic.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase
- **Fonts**: Crimson Pro (serif) + Inter (sans-serif)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the SQL in `supabase/schema.sql` in your Supabase SQL editor
3. Copy your project URL, anon key, and service role key

### 3. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (for admin)
- `ADMIN_USERNAME` - Username for /admin route
- `ADMIN_PASSWORD` - Password for /admin route
- `NEXT_PUBLIC_SITE_URL` - Your site URL for referral links

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── admin/          # Admin dashboard
│   ├── api/
│   │   ├── admin/      # Admin API routes
│   │   └── waitlist/   # Waitlist API routes
│   ├── privacy/        # Privacy policy page
│   ├── terms/          # Terms of service page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Landing page
├── components/
│   ├── FadeInSection.tsx   # Scroll animation wrapper
│   ├── WaitlistCounter.tsx # Live waitlist count
│   └── WaitlistForm.tsx    # Email signup form
├── lib/
│   ├── supabase.ts     # Supabase client
│   └── utils.ts        # Utility functions
supabase/
└── schema.sql          # Database schema
```

## Features

- **Email capture** with unique referral codes
- **Referral tracking** - track who referred whom
- **Waitlist counter** - live count of signups
- **Admin dashboard** at `/admin` - view and export email list
- **Scroll animations** - subtle fade-in effects
- **Mobile-first** responsive design
- **SEO optimized** with meta tags

## Design System

- **Colors**: Black (#000000), White (#FFFFFF), Gray (#737373)
- **Typography**: Crimson Pro for headlines, Inter for body
- **Spacing**: Generous white space, asymmetric grid
- **Animations**: Subtle fades, no dramatic effects

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Set environment variables in your Vercel project settings.
