"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getLaunchById, queryLaunches } from "./api";
import { buildQuery, buildQueryOptions } from "./query";
import type { LaunchFilters } from "./types";

export function useLaunches(filters: LaunchFilters) {
  return useInfiniteQuery({
    queryKey: ["launches", filters],
    queryFn: async ({ pageParam = 1, signal }) => {
      const query = buildQuery(filters);
      const options = buildQueryOptions(filters, pageParam);
      return queryLaunches(query, options, signal);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.nextPage : undefined,
    placeholderData: (prev) => prev,
  });
}

export function useLaunch(id: string) {
  return useQuery({
    queryKey: ["launch", id],
    queryFn: ({ signal }) => getLaunchById(id, signal),
    enabled: !!id,
  });
}
