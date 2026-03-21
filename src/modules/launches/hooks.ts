"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import type { QueryOptions } from "@/types/api";
import { getLaunchById, queryLaunches } from "./api";
import type { LaunchFilters, LaunchQuery } from "./types";

const PAGE_SIZE = 20;

function buildQuery(filters: LaunchFilters): LaunchQuery {
  const query: LaunchQuery = {};

  if (filters.status === "upcoming") query.upcoming = true;
  if (filters.status === "past") query.upcoming = false;

  if (filters.result === "success") query.success = true;
  if (filters.result === "failure") query.success = false;

  if (filters.search.trim()) {
    query.name = {
      $regex: filters.search.trim(),
      $options: "i",
    };
  }

  if (filters.dateFrom || filters.dateTo) {
    query.date_utc = {};
    if (filters.dateFrom) query.date_utc.$gte = new Date(filters.dateFrom).toISOString();
    if (filters.dateTo) query.date_utc.$lte = new Date(filters.dateTo).toISOString();
  }

  return query;
}

export function useLaunches(filters: LaunchFilters) {
  return useInfiniteQuery({
    queryKey: ["launches", filters],
    queryFn: async ({ pageParam = 1 }) => {
      const query = buildQuery(filters);
      const options: QueryOptions = {
        page: pageParam,
        limit: PAGE_SIZE,
        sort: { [filters.sortField]: filters.sortDirection },
      };
      return queryLaunches(query, options);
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
    queryFn: () => getLaunchById(id),
    enabled: !!id,
  });
}
