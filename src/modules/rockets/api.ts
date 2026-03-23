import { get } from "@/lib/api-client";
import { ENDPOINTS } from "@/config/endpoints";
import type { Rocket } from "./types";

export function getRocketById(id: string, signal?: AbortSignal): Promise<Rocket> {
  return get(ENDPOINTS.rockets.byId(id), signal);
}
