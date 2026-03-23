import { get } from "@/lib/api-client";
import { ENDPOINTS } from "@/config/endpoints";
import type { Launchpad } from "./types";

export function getLaunchpadById(id: string, signal?: AbortSignal): Promise<Launchpad> {
  return get(ENDPOINTS.launchpads.byId(id), signal);
}
