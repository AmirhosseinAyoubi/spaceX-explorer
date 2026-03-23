import type { QueryOptions } from "@/types/api";
import type { LaunchFilters, LaunchQuery, SortDirection, SortField } from "./types";

export const PAGE_SIZE = 20;

export const DEFAULT_FILTERS: LaunchFilters = {
  status: "all",
  result: "all",
  search: "",
  dateFrom: "",
  dateTo: "",
  sortField: "date_utc",
  sortDirection: "desc",
};

export function buildQuery(filters: LaunchFilters): LaunchQuery {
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

export function buildQueryOptions(filters: LaunchFilters, page: number): QueryOptions {
  return {
    page,
    limit: PAGE_SIZE,
    sort: { [filters.sortField]: filters.sortDirection },
  };
}

export function parseFiltersFromParams(
  params: Record<string, string | string[] | undefined>,
): LaunchFilters {
  const str = (key: string): string => {
    const v = params[key];
    return typeof v === "string" ? v : "";
  };

  return {
    status: (str("status") || DEFAULT_FILTERS.status) as LaunchFilters["status"],
    result: (str("result") || DEFAULT_FILTERS.result) as LaunchFilters["result"],
    search: str("search") || DEFAULT_FILTERS.search,
    dateFrom: str("dateFrom") || DEFAULT_FILTERS.dateFrom,
    dateTo: str("dateTo") || DEFAULT_FILTERS.dateTo,
    sortField: (str("sortField") || DEFAULT_FILTERS.sortField) as SortField,
    sortDirection: (str("sortDirection") || DEFAULT_FILTERS.sortDirection) as SortDirection,
  };
}
