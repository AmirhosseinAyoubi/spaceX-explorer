// TODO: Add endpoints for /payloads/:id and /cores/:id when those
// features are implemented in launch detail view.
// TODO: Add /crew/:id endpoint for crew member details.
export const ENDPOINTS = {
  launches: {
    query: "/launches/query",
    all: "/launches",
    byId: (id: string) => `/launches/${encodeURIComponent(id)}`,
  },
  rockets: {
    byId: (id: string) => `/rockets/${encodeURIComponent(id)}`,
  },
  launchpads: {
    byId: (id: string) => `/launchpads/${encodeURIComponent(id)}`,
  },
} as const;
