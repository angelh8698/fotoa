# CLAUDE.md — AI Assistant Guide for Fotoa

## Project Overview

**Fotoa** is an image analysis and mood board generation MVP. The application processes user-uploaded images to generate aesthetic mood boards with color palettes and styling filters.

**Current Status:** Early-stage project with specification document (README.md). Implementation in progress.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js** | Full-stack React framework (App Router) |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS** | Utility-first styling |
| **Supabase** | PostgreSQL database + BaaS (optional with fallbacks) |
| **pnpm** | Package manager |

## Quick Commands

```bash
pnpm install      # Install dependencies
pnpm dev          # Start development server (http://localhost:3000)
pnpm build        # Production build
pnpm lint         # Run linter
```

## Project Structure

```
fotoa/
├── app/
│   ├── page.tsx                    # Main client-side flow + editor
│   └── api/
│       ├── aesthetic/route.ts      # Mock AI analysis endpoint
│       └── export/route.ts         # Export pipeline endpoint
├── components/
│   └── ui/                         # Reusable UI components (buttons, inputs, cards)
├── lib/
│   ├── supabaseClient.ts           # Client-side Supabase helpers
│   └── supabaseAdmin.ts            # Server-side Supabase helpers
├── .env.local                      # Environment variables (not committed)
├── README.md                       # Project specification
└── CLAUDE.md                       # This file
```

## Core MVP Flow

1. **Handle Intake** — User enters Instagram handle
2. **Upload Gate** — User uploads exactly 3 JPG/PNG reference images
3. **Aesthetic Analysis** — `/api/aesthetic` performs mock CLIP + color clustering
4. **Mood Board Preview** — 2×3 collage with palette strip + aesthetic label
5. **Editor** — Client-side CSS filters (film, pastel, grain) and adjustments
6. **Export** — `/api/export` simulates persistence and returns download link

## Environment Variables

Create `.env.local` in project root:

```env
NEXT_PUBLIC_SUPABASE_URL="https://<project>.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="public-anon-key"
SUPABASE_SERVICE_ROLE_KEY="service-role-key"
```

**Note:** App runs without Supabase credentials but skips persistence with warnings.

## Database Schema

### `public.moodboards`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key (auto-generated) |
| handle | text | Instagram handle |
| palette | text[] | Array of color hex values |
| aesthetic | text | Aesthetic label/classification |
| prompt | text | User-provided prompt |
| uploads | jsonb | Reference image metadata |
| tiles | jsonb | Collage tile information |
| inserted_at | timestamptz | Creation timestamp |

### `public.exports`
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| handle | text | Instagram handle |
| board | jsonb | Full mood board data |
| inserted_at | timestamptz | Creation timestamp |

## API Endpoints

### `POST /api/aesthetic`
- **Input:** Uploaded reference images
- **Process:** Mock CLIP analysis + color clustering
- **Output:** `{ palette: string[], aesthetic: string }`
- **Persistence:** Logs to `moodboards` table if Supabase configured

### `POST /api/export`
- **Input:** Edited mood board data
- **Process:** Simulates Supabase storage write
- **Output:** Placeholder download URL
- **Persistence:** Logs to `exports` table

## Coding Conventions

### TypeScript
- Use strict TypeScript — avoid `any` types
- Define interfaces for all API request/response shapes
- Use type imports: `import type { ... }`

### React/Next.js
- Use App Router conventions (`app/` directory)
- Mark client components with `'use client'` directive
- Keep server components as default when possible
- Use React Server Components for data fetching

### Styling
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Component variants via Tailwind's class composition

### File Naming
- React components: PascalCase (`MoodBoard.tsx`)
- Utilities/helpers: camelCase (`supabaseClient.ts`)
- API routes: `route.ts` in appropriate directory

### Error Handling
- API routes should return appropriate HTTP status codes
- Graceful degradation when Supabase unavailable
- Log errors server-side, show user-friendly messages client-side

## Implementation Notes

### Mock vs Real Services
Currently using mocked implementations:
- **Image placeholders:** Unsplash URLs (to be replaced with Stable Diffusion/FLUX)
- **Aesthetic analysis:** Faked CLIP + K-Means (to be replaced with real ML service)
- **File storage:** Simulated (to be replaced with UploadThing/Supabase Storage)

### Client-Side Filters
Implemented via CSS filters (no external libraries needed):
- **Film effect** — sepia/contrast adjustments
- **Pastel effect** — saturation/brightness tweaks
- **Grain effect** — noise overlay
- **Adjustments** — brightness, contrast, warmth sliders

## Development Guidelines for AI Assistants

### Before Making Changes
1. Read relevant files before modifying
2. Understand the existing mock-first architecture
3. Check if Supabase helpers handle null credentials gracefully

### When Implementing Features
1. Follow the established project structure
2. Use TypeScript interfaces for data shapes
3. Add Tailwind classes for styling (no inline styles)
4. Ensure API routes handle missing Supabase gracefully
5. Keep mock/placeholder pattern for unreleased features

### Code Quality
- No unused imports or variables
- Consistent formatting (Prettier/ESLint if configured)
- Meaningful variable and function names
- Comment complex logic, not obvious code

### Testing Considerations
- Test with and without Supabase credentials
- Verify responsive design at multiple breakpoints
- Check error states and loading states

## Future Roadmap

- [ ] Replace Unsplash with generated assets (Stable Diffusion/FLUX)
- [ ] Implement real CLIP + K-Means analysis service
- [ ] Add user authentication and per-user storage
- [ ] Integrate UploadThing/Supabase Storage for file uploads
- [ ] Build premium tier with HD exports and advanced filters
