# SpaceX Explorer

A frontend application for exploring SpaceX launches, rockets, and launchpads. Built with Next.js 16, React 19, and TypeScript using the public SpaceX REST API v4.

Live: [spacex-explorer-spacex-explorer.2.rahtiapp.fi](https://spacex-explorer-spacex-explorer.2.rahtiapp.fi)

## How to Run

```bash
# Install dependencies
pnpm install

# Development
pnpm dev

# Production build
pnpm build && pnpm start

# Docker
docker compose up app
```

The app runs on `http://localhost:3000`. No environment variables are required — it defaults to the public SpaceX API.

## Features

**Launches List** — Server-side paginated, filtered, and sorted via `POST /launches/query`. Supports status (upcoming/past), result (success/failure), date range, sort by date or name, and mission name search. Results load through infinite scroll with skeleton placeholders.

**Launch Detail** — Each launch has its own route (`/launches/[id]`) showing mission info, status, links, and related rocket and launchpad data fetched in parallel. Flickr images (when available) are displayed in a gallery with keyboard-navigable lightbox.

**Favorites** — Bookmark launches with a heart icon. Persisted in localStorage via Zustand with proper hydration handling. Dedicated favorites page to browse and manage saved items.

**Statistics** — Launches per year, success rate trend, and distribution breakdown using Recharts. Data is computed from all launches and cached with ISR.

**Compare** — Side-by-side comparison of two launches including rocket specs, launchpad, success rate, and cost. Shareable via URL (`/compare?ids=id1,id2`). Picker shows recent launches as default suggestions.


## Architecture Decisions

**App Router over Pages Router** — The App Router provides server components by default, which keeps the client bundle lean. Server-side data fetching with `async` components is more straightforward than `getServerSideProps`, and the layout/route group system maps well to the app's structure (shared header/footer, route-level error boundaries).

**React Query over SWR** — React Query's infinite query support maps directly to the paginated `/launches/query` endpoint. Its built-in dehydration/hydration pattern works well with server components — data is prefetched on the server, serialized into the HTML, and picked up by the client without a loading flash. The cache is persisted to localStorage so returning users see data immediately.

**Zustand for favorites** — Lightweight, no provider needed, and the `persist` middleware handles localStorage serialization. Selective subscriptions (`useIsFavorite`) prevent unnecessary re-renders across the launch grid.

## SpaceX API Usage

All launch listing goes through `POST /launches/query` with server-side pagination, filtering, and sorting. The client never fetches all launches to filter locally — each filter change triggers a new query with the appropriate payload.

React Query handles retry with exponential backoff for 5xx errors and skips retries for 4xx. A toast notification system surfaces rate-limit (429) and server errors to the user.

## Performance

- **Virtualized list** — The launch grid uses react-window v2 synced to the page scrollbar (no double scrollbar). Only visible rows are rendered regardless of how many launches are loaded.
- **Image optimization** — All images go through `next/image` with explicit `sizes` hints so the server generates appropriately sized variants. Patches use `loading="lazy"`; above-the-fold hero images use `priority`.
- **ISR caching** — The home page uses `revalidate = 3600` with `searchParams`, so each filter/sort URL variant is server-rendered once and cached for an hour. Launch detail pages (`/launches/[id]`) use the same strategy — each launch is SSR'd with prefetched rocket and launchpad data, then cached for an hour. Statistics uses ISR as well. Static pages (compare, favorites) are prebuilt at build time.
- **Memoization** — Launch cards are wrapped in `React.memo`. Expensive computations (filtered lists, statistics) use `useMemo`. Callbacks that flow into child components use `useCallback`.
- **Query cache persistence** — React Query's cache is persisted to localStorage (capped at 3MB) so navigation between pages is instant on repeat visits.

## Accessibility

- Semantic HTML throughout (`nav`, `main`, `aside`, `section`, role attributes)
- Skip-to-content link for keyboard users
- All interactive elements are keyboard navigable (segmented controls use arrow keys, modals trap focus, dropdowns support Escape)
- ARIA attributes: `role="listbox"`, `aria-expanded`, `aria-activedescendant` on comboboxes; `role="radio"` with `aria-checked` on segmented controls
- Focus-visible outlines follow element border-radius
- Reduced motion respected for animations
- Color is never the only indicator of state (badges use text labels alongside color)

## Tradeoffs

- **`searchParams` makes the home page dynamic** — Using `searchParams` for SSR means the build output shows the page as dynamic rather than static. However, with `revalidate = 3600`, Next.js caches each URL variant on the server after the first request, so it behaves like ISR in practice. The tradeoff is that the very first request for a new filter combination hits the SpaceX API, but all subsequent requests within the hour are served from cache.
- **Flickr images are hotlinked** — The SpaceX API provides direct Flickr URLs. These go through Next.js image optimization on first load, but we depend on Flickr's availability.
- **No service worker** — Offline support for favorites and cached data would improve the experience on unreliable connections, but was deprioritized in favor of core features.
- **Compare fetches all launches for search** — The compare picker loads all launches into memory for client-side search. With ~200 launches this is fine, but wouldn't scale to thousands without switching to server-side search.

## Known Limitations / TODOs

- Retry with exponential backoff at the fetch level (currently handled by React Query's retry, not the HTTP client itself)
- Service worker for offline support
- Touch swipe gestures and pinch-to-zoom in the image gallery lightbox
- Payload and core data on the launch detail page (`/payloads/:id`, `/cores/:id`)
- Crew member details for crewed missions
- Filter presets for common queries (e.g. "Recent failures", "Starlink missions")
- Fuzzy search in the compare picker
- Persist last-used filters in localStorage
- Countdown timer for upcoming launches
- Drag-and-drop reordering on the favorites page

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI**: React 19, TypeScript, Tailwind CSS 4
- **Data**: React Query 5, Zustand 5
- **Charts**: Recharts 3
- **Virtualization**: react-window 2
- **Testing**: Vitest, Testing Library
- **Deployment**: Docker (standalone output), Rahti (OpenShift)
