# Auction XI

A multiplayer cricket-franchise auction and league simulator for web and Android.

## Product direction

- **Custom League:** 2–20 franchises, private rooms, human and AI team owners.
- **Official IPL Mode:** season-specific franchises, auction-eligible players and verified rules. This mode must only use a verified season data pack; do not infer or invent official rules.
- Live, server-authoritative bidding with purse and squad validation.
- Post-auction Playing XI builder, ball-by-ball probabilistic match simulation, league table, playoffs and championship presentation.
- Cinematic 3D presentation is a layer over the game state, not the source of truth.

## Current status

This repository currently contains the initial React + TypeScript + Vite web shell and responsive league setup preview. It is **not yet a working multiplayer auction**. Room creation, authentication, database persistence, bidding, match simulation, 3D arena and Android packaging remain future milestones.

## Stack direction

- React + TypeScript + Vite
- Three.js / React Three Fiber for optional 3D scenes
- Supabase Auth, PostgreSQL and Realtime for rooms and persisted state
- Server-side transactional operations for bids, purse changes and match results
- Capacitor for Android packaging after the web experience is stable

## Local development

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Non-negotiable integrity rules

1. Never trust the browser to decide a winning bid, update a purse, award a player or finalize a match.
2. Validate every bid and purchase atomically on the server.
3. Save a deterministic seed and generated delivery events for each simulated match so results can be audited and replayed.
4. Do not fabricate player ratings, statistics, auction eligibility or official rules. Store data provenance and season.
5. Keep every room isolated and enforce access with database policies.
6. Treat 3D animation as presentation; a slow or unsupported device must still be able to use the auction and scorecards.
7. Use original branding and obtain appropriate permissions before using protected league marks, logos or player likenesses commercially.

## Suggested build milestones

1. Web shell and league configuration.
2. Auth, lobby, room membership and team assignment.
3. Player data model and rating methodology.
4. Server-authoritative auction engine and AI owners.
5. Squad and Playing XI validation.
6. Deterministic ball-by-ball match simulation and scorecards.
7. Tournament scheduler, standings and playoffs.
8. 3D auction arena and match presentation.
9. Android packaging, performance, security and end-to-end tests.
