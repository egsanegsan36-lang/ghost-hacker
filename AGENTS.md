# Horizon Properties — working notes

Marketing site for Horizon Properties: Vite + React + TypeScript single-page app.
There is no backend; content lives in `src/data` and user actions are kept in the
browser (see "Data" below).

## Run it

```bash
docker compose -f docker-compose.base44.yml up -d     # http://localhost:3000
docker compose -f docker-compose.base44.yml logs -f web
```

The compose service runs `npm install` on start (dependencies live in the
`node_modules` named volume) and then `vite` in dev mode with hot reload, so
source edits appear without a rebuild.

## Checks

```bash
docker compose -f docker-compose.base44.yml exec -T web npx tsc --noEmit
docker compose -f docker-compose.base44.yml exec -T web npm run build
```

## Data

- `src/data/properties.ts` — the eight listings, each with slug, pricing, specs,
  four image ids and an agent id. `src/data/team.ts` holds agents plus the firm's
  contact details; `src/data/services.ts` holds services, reasons and stats.
- Favourites, enquiries and newsletter signups persist in `localStorage`
  (`horizon.favorites`, `horizon.enquiries`, `horizon.newsletter`). The single
  place to change when a real CRM/API exists is `saveEnquiry` in
  `src/lib/enquiries.ts`.
- Images are hot-linked from the Unsplash CDN through `src/lib/images.ts`
  (`photoUrl` / `photoSrcSet`), which also builds the responsive `srcset`. Swap
  the ids in the data files, or point the helpers at local assets, before going
  live — the CDN is fine for development but not something to depend on in
  production.

## Notes for future edits

- Type and colour tokens are in `src/styles/tokens.css`; layout primitives
  (`.shell`, `.section`, `.btn`, `.eyebrow`, `.reveal`) are in
  `src/styles/base.css`. Section-level styles are split by feature:
  `src/styles/sections.css` (home + page header), `src/pages/pages.css`
  (listing, detail, about, services, team, contact), and a CSS file beside each
  component that needs its own.
- Fonts are loaded from Google Fonts in `index.html` (Cormorant Garamond for
  display, Inter for UI) with serif/system fallbacks.
- The preview proxy's host is allowed through Vite's
  `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` variable, passed bare in the compose
  `environment:` block — no config file change is needed for the sandbox.
- Scroll reveals use one shared `IntersectionObserver` (`src/components/ui/Reveal.tsx`)
  and are disabled under `prefers-reduced-motion`.
- The property carousel is a native scroll container with scroll-snap; its
  padding and `scroll-padding-inline` both align to the page grid, so keep them
  in sync if the shell width changes.
