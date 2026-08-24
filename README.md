# Waveline Motors — Frontend Scaffold

React + Vite + Tailwind v4, React Router. Mock data only (no Supabase wired up yet).

## Run it
```
npm install
npm run dev
```

## Structure
- `src/pages/` — one file per route
- `src/components/` — layout, ui, and per-entity components (vehicle, brand, home...)
- `src/lib/mock/` — placeholder data standing in for Supabase queries until the DB schema is built

## Routes implemented
/, /vehicles, /evolution, /brands, /news — fully built with mock data
/vehicles/:slug, /brands/:slug, /news/:slug, /videos, /for-sale, /dealers, /garage,
/kenya, /creative, /partner-with-us — placeholder pages (scaffolded, awaiting Phase 2+ content/data)
