"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllLaunches } from "@/modules/launches/api";
import type { Launch } from "@/modules/launches/types";
import type { AggregatedStats, YearlyStats } from "./types";

function computeYearlyStats(launches: Launch[]): YearlyStats[] {
  const byYear = new Map<string, { total: number; successes: number; failures: number }>();

  for (const launch of launches) {
    if (launch.upcoming) continue;

    const year = new Date(launch.date_utc).getFullYear().toString();
    const entry = byYear.get(year) ?? { total: 0, successes: 0, failures: 0 };

    entry.total++;
    if (launch.success === true) entry.successes++;
    if (launch.success === false) entry.failures++;

    byYear.set(year, entry);
  }

  return Array.from(byYear.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([year, stats]) => ({
      year,
      ...stats,
      successRate: stats.total > 0 ? Math.round((stats.successes / stats.total) * 100) : 0,
    }));
}

export function useStatistics() {
  return useQuery<AggregatedStats>({
    queryKey: ["statistics"],
    queryFn: async () => {
      const launches = await getAllLaunches();
      return {
        yearlyStats: computeYearlyStats(launches),
        totalLaunches: launches.filter((l) => !l.upcoming).length,
        totalSuccesses: launches.filter((l) => l.success === true).length,
        totalFailures: launches.filter((l) => l.success === false).length,
        upcomingCount: launches.filter((l) => l.upcoming).length,
      };
    },
    staleTime: 5 * 60 * 1000,
  });
}
