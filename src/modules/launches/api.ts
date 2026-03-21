import { get, post } from "@/lib/api-client";
import { ENDPOINTS } from "@/config/endpoints";
import type { PaginatedResponse, QueryOptions } from "@/types/api";
import type { Launch, LaunchQuery } from "./types";

export function queryLaunches(
  query: LaunchQuery = {},
  options: QueryOptions = {},
): Promise<PaginatedResponse<Launch>> {
  return post(ENDPOINTS.launches.query, { query, options });
}

export function getLaunchById(id: string): Promise<Launch> {
  return get(ENDPOINTS.launches.byId(id));
}

export function getAllLaunches(): Promise<Launch[]> {
  return get(ENDPOINTS.launches.all);
}
