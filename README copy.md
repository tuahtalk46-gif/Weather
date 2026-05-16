# Anime Info

A fast, minimal web app for discovering and exploring anime. Powered by the [Jikan API](https://api.jikan.moe/v4) — an unofficial REST interface for MyAnimeList — with no login or API key required.

---

## What it does

- Search any anime by title, genre, score, type, or release season
- View full details — synopsis, score, ranking, episode count, studios, and air dates
- Browse top-rated and trending anime
- Discover what's airing this season
- Get recommendations, reviews, and related shows for any title
- Look up characters, voice actors, and staff

---

## Tech stack

| Layer | Choice |
|---|---|
| API | [Jikan REST API v4](https://api.jikan.moe/v4) |
| Auth | None required |
| Data format | JSON over HTTP (GET only) |

---

## Getting started

No setup required beyond having a way to make HTTP requests. The API is public and free.

```
Base URL: https://api.jikan.moe/v4
```

Example — search for an anime:

```
GET https://api.jikan.moe/v4/anime?q=cowboy+bebop
```

Example — get full details by ID:

```
GET https://api.jikan.moe/v4/anime/1/full
```

---

## Key endpoints used

| What | Endpoint |
|---|---|
| Search anime | `GET /anime?q={query}` |
| Anime details | `GET /anime/{id}` |
| Full details (all-in-one) | `GET /anime/{id}/full` |
| Episodes | `GET /anime/{id}/episodes` |
| Characters | `GET /anime/{id}/characters` |
| Recommendations | `GET /anime/{id}/recommendations` |
| Currently airing | `GET /seasons/now` |
| Top ranked | `GET /top/anime` |
| Random anime | `GET /random/anime` |

Full API documentation: [docs.api.jikan.moe](https://docs.api.jikan.moe)

---

## Rate limits

The Jikan API is free but rate-limited:

- 60 requests per minute
- 3 requests per second

Responses are cached by Jikan, so repeated identical requests don't count against your limit.

---

## Design system

This project uses a custom bold design system built around:

- Primary color: Violet (`#8B5CF6`)
- Accent color: Electric Amber (`#F59E0B`)
- Full dark mode support via CSS variables
- Icons: [Tabler Icons](https://tabler.io/icons) (outline)
- Motion tokens for consistent animation

See `agent.md` for implementation guidance.

---

## Project structure

```
/
├── README.md
├── agent.md
└── src/
    ├── api/          # Jikan API calls
    ├── components/   # UI components
    ├── pages/        # App views (search, detail, top, seasonal)
    └── styles/       # Design system CSS variables
```

---

## License

This project is for personal/educational use. Anime data is sourced from [MyAnimeList](https://myanimelist.net) via the unofficial Jikan API. All content rights belong to their respective owners.
