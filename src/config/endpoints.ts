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
