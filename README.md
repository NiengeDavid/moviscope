# MoviScope 🎬

A production-quality movie discovery app built with Next.js 15, TypeScript, and Tailwind CSS — powered by the TMDB API.

> "This product uses the TMDB API but is not endorsed or certified by TMDB."

**Live URL:** [https://frontend-assessment-david-nienge.vercel.app/]  
**Repository:** [https://github.com/NiengeDavid/frontend-assessment-David-Nienge]

---

## Quick Start

```bash
git clone https://github.com/NiengeDavid/frontend-assessment-David-Nienge.git
cd frontend-assessment-David-Nienge
pnpm install
cp env.example .env.local   # add your TMDB credentials
pnpm dev
```

Visit `http://localhost:3000`

---

## Environment Variables

```bash
# env.example
TMDB_READ_ACCESS_TOKEN=
TMDB_API_KEY=
```

Both are available from your [TMDB account settings](https://www.themoviedb.org/settings/api).  
`TMDB_READ_ACCESS_TOKEN` is the Bearer token used for all API requests.  
`TMDB_API_KEY` is kept as a fallback reference but not actively used in requests.

---

## Features

- **Listing page** — SSR grid of 20 movies per page with poster, title, year and rating
- **Detail page** — full movie info, backdrop hero, cast, runtime, budget, revenue
- **Search** — debounced (300ms) text search via TMDB `/search/movie`
- **Filters** — genre, year, and sort order; all reflected in the URL
- **Pagination** — URL-driven with ellipsis logic, clamped to TMDB's 500 page limit
- **Loading states** — skeleton loaders matching the exact card layout
- **Error boundaries** — friendly error UI at both route levels
- **Empty state** — dedicated UI when search/filter returns no results

---

## Architecture Decisions

### Folder Structure

app/ → Next.js App Router pages, layouts, loading/error
components/ → Reusable UI components, co-located per feature
MovieCard/
MovieGrid/
FilterBar/
Pagination/
Breadcrumb/
CastCard/
Header/
EmptyState/
features/ → (reserved for future feature-scoped logic)
lib/
tmdb.ts → All TMDB fetch calls — components never call fetch() directly
hooks/
useDebounce.ts → Reusable debounce hook used by FilterBar
types/
tmdb.ts → All shared TMDB TypeScript interfaces
next.ts → Next.js-specific shared types
tests/
components/ → Vitest + React Testing Library tests
mocks/
next/ → Mocks for next/image and next/navigation

### Why this structure?

The API layer is fully abstracted behind `lib/tmdb.ts`. No component calls `fetch()` directly — this makes the data layer independently testable and swappable. All shared TypeScript types live in `types/` to avoid inline type duplication across components.

Components are co-located in their own folders. This makes it easy to find styles, tests, and subcomponents without hunting across a flat directory.

### Pagination vs Infinite Scroll

I chose **pagination** over infinite scroll for three reasons:

1. URL-driven pages are shareable and bookmarkable — a core requirement of the spec
2. SSR is straightforward with page numbers as query params; infinite scroll with SSR requires additional complexity (hydration, scroll restoration)
3. Pagination gives users a sense of position within results, which is appropriate for a discovery/browsing context

### Search Architecture

Search uses TMDB's `/search/movie` endpoint when a query is present, and `/discover/movie` for browse/filter mode. This is intentional — the two endpoints return different result shapes and are optimised for different use cases. Switching between them happens transparently in `lib/tmdb.ts`.

The FilterBar is a client component that owns all filter state locally, then syncs to the URL via `router.push`. The listing page reads from URL params server-side on each navigation. This means:

- Filters are shareable via URL
- The server always renders the correct data on first load
- No client-side global state management needed

---

## API Caching Strategy

Each TMDB fetch call uses a deliberate Next.js cache setting, documented here:

| Function            | Endpoint              | Cache Setting       | Reason                                                                   |
| ------------------- | --------------------- | ------------------- | ------------------------------------------------------------------------ |
| `getGenres()`       | `/genre/movie/list`   | `force-cache`       | Genre list never changes — safe to cache indefinitely                    |
| `getMovies()`       | `/discover/movie`     | `revalidate: 3600`  | Popularity rankings shift hourly; fresh enough without hammering the API |
| `getMovieById()`    | `/movie/{id}`         | `revalidate: 86400` | Movie metadata rarely changes; 24hr revalidation is sufficient           |
| `getMovieCredits()` | `/movie/{id}/credits` | `revalidate: 86400` | Same reasoning as movie detail                                           |
| `searchMovies()`    | `/search/movie`       | `no-store`          | User-specific query — must always return fresh results                   |

---

## Performance Optimisations

### 1. `next/image` with `priority` on above-the-fold images

All images use `next/image` with explicit `sizes` attributes. The first 4 cards in the grid receive `priority={true}`, which adds a `<link rel="preload">` to the document head and sets `loading="eager"`. This directly improves LCP by ensuring the first visible posters are fetched immediately.

### 2. `next/font` for font optimisation

Inter is loaded via `next/font/google` with `display: swap`. This eliminates the render-blocking Google Fonts request and prevents layout shift from font loading.

### 3. Next.js fetch cache settings

Rather than fetching all data fresh on every request, each API call uses the most appropriate cache strategy (see table above). This reduces TTFB on cached pages significantly.

### 4. Suspense boundaries for client components

`FilterBar` and `Pagination` use `useSearchParams()` which requires a Suspense boundary in Next.js 15. Both are wrapped in lightweight wrapper components that provide a skeleton fallback, preventing the entire page from being blocked during client hydration.

### 5. Parallel data fetching

On both the listing page and detail page, independent data fetches are run in parallel with `Promise.all()` rather than sequentially. On the listing page, genres and movies are fetched simultaneously. On the detail page, movie details and credits are fetched together — cutting load time roughly in half for those pages.

---

## Testing

```bash
pnpm test:run
```

Two component suites, 13 tests total:

**MovieCard** (6 tests)

- Renders title, year and rating correctly
- Renders poster image with correct alt text
- Renders initial letter fallback when poster is missing
- Links to correct detail route
- Renders overview text
- Shows N/A when release date is absent

**FilterBar** (7 tests)

- Renders all inputs and dropdowns
- Renders all genre options
- Updates search input value as user types
- Updates genre dropdown value on selection
- Shows filter tag and clear button when search is active
- Shows filter tag for selected genre
- Clears all filters when "Clear all" is clicked

Tests use Vitest + React Testing Library. `next/image` and `next/navigation` are mocked to isolate component behaviour from Next.js internals.

---

## Trade-offs & Known Limitations

### What I'd do with more time

- **End-to-end tests** — Playwright tests covering the full search → filter → detail flow would complement the unit tests well
- **Bonus B-2: Suspense streaming** — wrapping the detail page cast fetch in a Suspense boundary so the movie info renders immediately while cast loads separately
- **Bonus B-3: Accessibility audit** — run axe-core and address any findings; the current implementation uses semantic HTML and aria labels but hasn't been formally audited
- **Cloudflare Workers deployment** — I chose Vercel for this submission (see below) but would explore OpenNext for edge caching in a production scenario

### Known limitations

- TMDB caps paginated results at page 500 — this is handled by clamping `totalPages` in the Pagination component
- The year filter only works in `/discover/movie` mode — when a search query is active, the year filter is ignored because TMDB's `/search/movie` endpoint doesn't support year filtering. This is a TMDB API constraint, not a bug
- Cast members without a profile photo show an initial letter fallback — a silhouette placeholder image would be more polished

### Why Vercel over Cloudflare Workers

Vercel was chosen for this submission because:

1. Native Next.js support with zero configuration — no adapter layer needed
2. Deployment is deterministic and fast, reducing risk close to the deadline
3. The assessment's core scoring criteria are all fully met on Vercel

Cloudflare Workers via OpenNext is the better long-term choice for production — edge caching, lower latency globally, and alignment with Checkit's production stack. Given more time I would implement it with the `@opennextjs/cloudflare` adapter and add `x-cache-status` headers as described in bonus task B-1.

---

## Stack

- **Framework** — Next.js 16 (App Router)
- **Language** — TypeScript (strict mode)
- **Styling** — Tailwind CSS
- **Data fetching** — Native `fetch` with Next.js cache semantics
- **Testing** — Vitest + React Testing Library
- **Deployment** — Vercel
- **API** — [The Movie Database (TMDB)](https://developer.themoviedb.org)
