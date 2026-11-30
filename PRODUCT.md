# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary user is a single person running their own instance: they self-host Ani Seek (Docker Compose on a home server, NAS or VPS) to manage their personal anime library. In a typical session they search for a title, save it to their list, check what is airing this week, and queue single episodes or whole seasons to download to their own disk, then watch them later outside the app.

Roles (owner, admin, member) and invitation-based registration exist and must keep working, but sharing an instance with other people is secondary to the single-owner use case.

A second audience sees only the landing page at `/`: people evaluating Ani Seek as an open-source project (for example arriving from GitHub or a demo instance).

## Product Purpose

Ani Seek lets one person search, save and download anime episodes from their own server, with real-time download progress, an airing calendar for saved shows, download history and per-anime storage management. Success means the owner can go from "I want to watch this" to the episode sitting on their disk without leaving the app, and can see at a glance what is airing, what is downloading and how much space it takes.

## Positioning

- **No torrents, no indexers.** Episodes are fetched by scraping anime sites directly (currently AnimeAV1, via the `ani-scrapy` library). There is no *arr stack, torrent client or indexer to set up.
- **Your files.** Downloaded episodes live on the owner's disk: no ads, no subscriptions, and no dependence on the source site staying online after download.
- **AI agents as first-class clients.** A built-in MCP server lets an agent (Claude Code, Claude Desktop) search, save and download on the user's behalf with a per-user API key, acting with that user's role.

"All-in-one / lightweight" was not confirmed as a differentiator; do not lead with it.

## Operating Context

- Deployed by the operator with Docker Compose (`compose.yaml`, `.env`); served at `http://localhost:3000` by default, optionally behind HTTPS for internet-facing setups (`docs/deployment.md`).
- Fresh installs create the owner from `OWNER_USERNAME` / `OWNER_PASSWORD`; `AUTH_ENABLED=false` removes login for trusted single-user setups.
- Downloads run in a background worker (Dramatiq) and report progress over SSE; the UI must reflect long-running, asynchronous work.
- The MCP server is off by default and enabled by the owner in Instance Settings; API keys are generated in Profile → AI agents.
- Source content is anime with Spanish subtitles, from Spanish-language sites.

## Capabilities and Constraints

- Shipped: search, saved list, airing calendar by weekday, single and bulk season downloads with live progress, download history, storage per anime with deletion, dashboard (stats, recent episodes, storage), profile, user management and invitations, instance settings (registration policy, ownership transfer, MCP toggle), franchises (create and list only), MCP server.
- Scraping currently uses a single provider (AnimeAV1). Multi-provider with fallback (JKAnime), AniList metadata, automation (auto-download, notifications, visible queue) and full franchise management are planned but not shipped (`docs/roadmap/`). A built-in player and watch progress were dropped and must not be reintroduced as implied features.
- UI language is English. This is a committed choice, not a gap, even though the content sources are Spanish-language.
- The app ships dark mode by default (`<html class="dark">`).
- Terminology in the UI: Search, Saved, Calendar, Downloads, Storage, Home, Profile, User Management, Instance Settings, Franchise; roles are Owner, Admin, Member.

## Brand Commitments

- Name: **Ani Seek** (repository and package name `aniseek`).
- Existing assets: `frontend/public/favicon.ico`, `frontend/public/logo192.png`.
- Open-source project under the Apache License 2.0, authored by Jonathan García.
- The project carries an explicit "educational purposes only" disclaimer about scraping and compliance with source sites' terms; public-facing surfaces must not contradict it or encourage misuse.

## Evidence on Hand

- Demo video linked in `README.md` (GitHub user-attachments asset).
- Feature list, quick start and MCP setup in `README.md` and `docs/mcp.md`.
- There are no testimonials, user counts, download statistics, benchmarks or press. Do not invent any.
- The current landing hero claims anime "from multiple sources"; only one provider is shipped today. Public copy must match shipped capability.

## Product Principles

1. **The owner's library comes first.** Optimize for one person managing their own collection; multi-user features must not add friction to that path.
2. **Long work stays visible.** Downloads are slow and asynchronous; progress, state and failures should always be readable without refreshing or guessing.
3. **Own the files.** The value is episodes on the user's disk; storage, history and deletion are core, not settings.
4. **Agents are users too.** Anything a person can do through the UI should stay coherent with what the MCP server exposes under the same role.
5. **Claim only what ships.** Public surfaces describe shipped capability, never roadmap items.

## Accessibility & Inclusion

Mobile is a first-class context: the authenticated app must be fully usable on a phone, with no horizontal scrolling, a single page scroll and every action reachable within the viewport (see `openspec/specs/mobile-views` and the 768px threshold in `openspec/specs/app-navigation`). No formal WCAG conformance target has been set.
