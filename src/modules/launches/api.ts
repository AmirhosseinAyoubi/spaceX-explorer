import { get, post } from "@/lib/api-client";
import { ENDPOINTS } from "@/config/endpoints";
import type { PaginatedResponse, QueryOptions } from "@/types/api";
import type { Launch, LaunchQuery } from "./types";

export function queryLaunches(
  query: LaunchQuery = {},
  options: QueryOptions = {},
  signal?: AbortSignal,
): Promise<PaginatedResponse<Launch>> {
  return post(ENDPOINTS.launches.query, { query, options }, signal);
}

export function getLaunchById(id: string, signal?: AbortSignal): Promise<Launch> {
  return get(ENDPOINTS.launches.byId(id), signal);
}

export function getAllLaunches(signal?: AbortSignal): Promise<Launch[]> {
  return get(ENDPOINTS.launches.all, signal);
}
