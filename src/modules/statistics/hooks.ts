"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllLaunches } from "@/modules/launches/api";
import { computeStatistics } from "./compute";
import type { AggregatedStats } from "./types";

export function useStatistics() {
  return useQuery<AggregatedStats>({
    queryKey: ["statistics"],
    queryFn: async ({ signal }) => {
      const launches = await getAllLaunches(signal);
      return computeStatistics(launches);
    },
    staleTime: 5 * 60 * 1000,
  });
}
