# AGENTS.md

## Project overview

NUTFS E-Voting - a Next.js 15 App Router frontend with Supabase backend.

## Environment variables

All secrets live in `.env.local` (never committed).

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase API base URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public API key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key |

## Architecture patterns

- Server Components used by default
- Client Components only for interactivity (`"use client"`)
- Server Actions for data mutations (`"use server"`)
- Supabase SSR package for auth and data fetching
- Tailwind CSS v4 + shadcn/ui for styling
