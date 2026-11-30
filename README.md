# VBYLD 2027 — MP State Championship Portal

Info portal for **Viksit Bharat Young Leaders Dialogue** Madhya Pradesh State Championship Round (4–5 Dec 2026, Bhopal).

## Setup

```bash
pnpm install
cp .env.example .env.local
# Set GOOGLE_GENERATIVE_AI_API_KEY, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
pnpm dev
```

Visitor name/district capture writes to Supabase table `vbyld-data` after 30 seconds on the site (name required). Use the header **हिन्दी / English** toggle for language. Participant and visitor avatars use DiceBear pixel-art. Chatbot runs on Gemini. Venue: TT Ground, Bhopal.

## Scripts

- `pnpm convert:participants` — regenerate `src/data/districtTeams.json` from the Excel in `public/` (phones masked to last 4 digits).
- `pnpm build:ai-context` — refresh SOP/PPT text extracts under `src/data/ai-context/` for the chatbot.

## Stack

Next.js 16, Tailwind CSS v4, Vercel AI SDK (`gpt-5-nano`), Poppins / MyBharat design tokens from `DESIGN.md`.
