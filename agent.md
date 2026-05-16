# agent.md

Guidelines for any AI agent or developer working on this project.

---

## Project identity

This is an anime discovery and info app that wraps the Jikan API (unofficial MyAnimeList REST API). It is read-only — no user accounts, no writes, no authentication. The entire surface area is fetching and displaying anime data.

---

## API rules

**Base URL:** `https://api.jikan.moe/v4`

- All requests are GET. There are no POST, PUT, or DELETE endpoints.
- No API key or auth header is needed.
- Rate limit: 60 requests/minute, 3 requests/second. Always add a delay between rapid sequential calls.
- If a request returns 429, back off and retry after 1 second.
- If a request returns 404, the resource doesn't exist on MyAnimeList — show a "not found" state, don't retry.
- Prefer `/anime/{id}/full` over `/anime/{id}` when you need complete data — it combines multiple endpoints into one call and saves quota.

**Pagination:** list endpoints return paginated results. Always check `pagination.has_next_page` before offering a "load more" control.

**Never invent anime data.** If the API doesn't return it, it doesn't exist. Don't fill gaps with hallucinated titles, scores, or synopses.

---

## Design system

All visual output must use the project design system. Do not introduce new colors, fonts, or motion values outside of these tokens.

### Colors

```css
/* Light mode */
--color-primary-500: #8B5CF6;   /* violet — buttons, links, highlights */
--color-primary-600: #7C3AED;   /* violet hover */
--color-primary-800: #4C1D95;   /* violet on light fills */
--color-accent-500:  #F59E0B;   /* amber — badges, accents, CTAs */
--color-accent-600:  #D97706;   /* amber hover */
--color-neutral-900: #1A1830;   /* body text */
--color-neutral-600: #4B4868;   /* secondary text */
--color-neutral-400: #8884A0;   /* hints, placeholders */
--color-neutral-100: #E2E0F0;   /* borders */
--color-neutral-50:  #F8F7FF;   /* surface / page bg */

/* Dark mode (prefers-color-scheme: dark) */
--color-primary-500: #A78BFA;
--color-accent-500:  #FCD34D;
--color-bg:          #1A1830;
--color-bg-surface:  #2D2B45;
--color-bg-elevated: #3A3858;
--color-text-primary:   #F8F7FF;
--color-text-secondary: #C4C2D4;
```

### Typography

- Two weights only: 400 (regular) and 500 (bold). Never 600 or 700.
- Sentence case everywhere — no Title Case, no ALL CAPS.
- Headings: h1 22px, h2 18px, h3 16px — all weight 500.
- Body: 16px, weight 400, line-height 1.7.
- Minimum font size: 11px (labels, captions only).

### Spacing

Use rem for vertical rhythm (1rem, 1.5rem, 2rem) and px for component-internal gaps (8px, 12px, 16px).

### Border radius

- Components: 8px (`--border-radius-md`)
- Cards: 12px (`--border-radius-lg`)
- Pills/badges: 20px

### Motion tokens

```css
--duration-fast:   150ms;
--duration-base:   250ms;
--duration-slow:   400ms;
--duration-enter:  500ms;
--ease-default:    cubic-bezier(0.4, 0, 0.2, 1);
--ease-out:        cubic-bezier(0, 0, 0.2, 1);
--ease-spring:     cubic-bezier(0.34, 1.56, 0.64, 1);
```

Use `--ease-spring` for pop-in UI elements (cards appearing, modals entering). Use `--ease-out` for most transitions. Never animate without a duration token.

### Icons

Use [Tabler Icons](https://tabler.io/icons) outline set only. No filled variants. Size via `font-size` (16–20px inline, 24px max decorative). Decorative icons get `aria-hidden="true"`.

---

## Component conventions

### Anime cards

Every anime card must display at minimum:
- Cover image (use `images.jpg.image_url` or `images.webp.image_url`)
- Title (prefer English title; fall back to romaji)
- Score (show `—` if null, never `0` or `undefined`)
- Type + episode count (e.g. "TV · 26 eps")

### Score display

Scores from Jikan are floats out of 10. Always render to one decimal place (`score.toFixed(1)`). If `score` is null, render `—`.

### Images

Always provide an `alt` attribute. Use the anime title as alt text. If an image URL is missing, show a neutral placeholder — never a broken image tag.

### Empty and error states

Every data-fetching view needs three states:
1. Loading — show a skeleton or spinner
2. Empty — friendly message, suggest a search or browsing top anime
3. Error — human-readable message + retry option. Don't expose raw API errors to users.

---

## What to build / what exists

### Core views

| View | Route (suggested) | Key API call |
|---|---|---|
| Search | `/search?q=` | `GET /anime?q={query}` |
| Anime detail | `/anime/{id}` | `GET /anime/{id}/full` |
| Seasonal | `/seasonal` | `GET /seasons/now` |
| Top anime | `/top` | `GET /top/anime` |
| Random | `/random` | `GET /random/anime` → redirect to detail |

### Planned / not yet built

- Character detail pages (`/characters/{id}`)
- Staff / voice actor pages (`/people/{id}`)
- Genre browsing (`/genres/anime`)
- User MAL profile lookup (`/users/{username}`)

---

## What not to do

- Do not add user authentication or a backend. This app is purely client-side.
- Do not store or cache anime data in a database. Jikan handles caching.
- Do not display adult content. Use `sfw=true` on all search calls.
- Do not scrape MyAnimeList directly. Only use the Jikan API.
- Do not introduce third-party UI libraries (MUI, Chakra, etc.) — the design system is custom.
- Do not hardcode anime IDs anywhere except in tests.
