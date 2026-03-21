export interface YearlyStats {
  year: string;
  total: number;
  successes: number;
  failures: number;
  successRate: number;
}

export interface AggregatedStats {
  yearlyStats: YearlyStats[];
  totalLaunches: number;
  totalSuccesses: number;
  totalFailures: number;
  upcomingCount: number;
}
