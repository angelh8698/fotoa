# Fotoa — MVP

Next.js + Tailwind + Supabase implementation based on `../project.fotoa` PRD. The prototype walks through the full MVP flow:

1. **Handle intake** — user enters an Instagram handle.
2. **Upload gate** — user uploads exactly three JPG/PNG references.
3. **Aesthetic analysis** — server route `/api/aesthetic` fakes CLIP + color clustering, persists runs to Supabase when configured.
4. **Mood board preview** — 2×3 collage with palette strip + aesthetic label.
5. **Editor** — client-side filters (film, pastel, grain) and adjustments (brightness/contrast/warmth) using CSS filters.
6. **Export** — `/api/export` simulates writing to Supabase `exports` and returns a placeholder download link.

All data currently uses mocked AI assets (Unsplash placeholders) but the plumbing is ready for real models and storage.

## Getting started

```bash
pnpm install
pnpm dev
```

## Environment

Create `fotoa/.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL="https://<project>.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="public-anon-key"
SUPABASE_SERVICE_ROLE_KEY="service-role-key" # required for server routes to persist
```

Without Supabase credentials the app still works, but API routes will skip persistence and log a warning.

## Supabase schema (suggested)

```sql
create table public.moodboards (
  id uuid default gen_random_uuid() primary key,
  handle text,
  palette text[],
  aesthetic text,
  prompt text,
  uploads jsonb,
  tiles jsonb,
  inserted_at timestamptz default now()
);

create table public.exports (
  id uuid primary key,
  handle text,
  board jsonb,
  inserted_at timestamptz default now()
);
```

Remember to enable Row Level Security and add policies or run the API routes with a service role key.

## Project layout

- `app/page.tsx` — client-side flow + editor components.
- `app/api/aesthetic/route.ts` — mock AI analysis, Supabase logging.
- `app/api/export/route.ts` — export pipeline.
- `lib/supabaseClient.ts` and `lib/supabaseAdmin.ts` — shared client helpers.
- `components/ui/*` — buttons, inputs, cards.

## Next steps

- Replace Unsplash placeholders with generated assets (Stable Diffusion, FLUX, etc.).
- Swap mock analysis for CLIP/K-Means service and store prompts/palettes per user.
- Integrate UploadThing/Supabase Storage for actual file uploads, then feed signed URLs to the AI service.
- Build the premium upsell around HD exports and advanced filters.
# fotoa
