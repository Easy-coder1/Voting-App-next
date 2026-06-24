# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Getting Started

### Project Summary
The project is a Next.js 15 App Router application with a Supabase backend. It uses Server Components by default, Client Components only for interactivity (use client), Supabase SSR for auth and data fetching, and Tailwind CSS v4 with shadcn/ui for styling.

### Environment Variables
All secrets are stored in .env.local:
- NEXT_PUBLIC_SUPABASE_URL: Supabase API base URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY: Public API key
- SUPABASE_SERVICE_ROLE_KEY: Server-only admin key

### Core Architecture
- File Structure:
  - src/ – React components, layouts, and server actions
  - supabase/ – Supabase client and database scripts
  - public/ – Static assets
  - components.json – Component registry
  - next.config.ts – Next.js configuration
- Key Scripts (from package.json):
  - npm run dev – Start development server
  - npm run build – Build production bundle
  - npm run start – Run built app
  - npm run lint – Lint source files
  - npm test – Run tests (Jest)
  - npm run db:reset – Reset Supabase local database

### Common Commands
- Development: npm run dev
- Build: npm run build
- Start production: npm run start
- Run tests: npm test
- Run single test: npm test -- -t 'test name'
- Lint: npm run lint
- Open Supabase dashboard: npx supabase Studio

### Testing
- Tests are located in __tests__/ folders alongside components.
- Use npm test to run all tests; use npm test -- -t 'test name' to run a specific test.

### Deployment
- Deploy to Vercel via the vercel CLI or GitHub integration.
- Ensure environment variables are set in Vercel project settings.

---
Future instances should keep this file updated with any new commands or architectural changes as the project evolves.