"use client";

import { useStatistics } from "@/modules/statistics/hooks";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { ErrorState } from "@/components/ui/ErrorState";
import { StatCard } from "./StatCard";
import { StatsLoadingSkeleton } from "./StatsLoadingSkeleton";
import { LaunchesPerYearChart } from "./LaunchesPerYearChart";
import { SuccessRateChart } from "./SuccessRateChart";
import { DistributionChart } from "./DistributionChart";

// TODO: Add interactive chart tooltips with detailed launch info on hover.
// TODO: Add rocket-specific success rate breakdown chart.
// TODO: Add launchpad utilization chart showing launches per pad over time.
// TODO: Add date range filter to scope statistics to a specific time period.
export function StatisticsContent() {
  const { data: stats, isLoading, isError, error, refetch } = useStatistics();

  return (
    <Section>
      <Container>
        <Heading as="h1" className="mb-6">
          Statistics
        </Heading>

        {isLoading ? (
          <StatsLoadingSkeleton />
        ) : isError ? (
          <ErrorState
            message={error?.message || "Failed to load statistics."}
            onRetry={() => refetch()}
          />
        ) : stats ? (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <StatCard
                label="Total Launches"
                value={stats.totalLaunches}
              />
              <StatCard
                label="Successful"
                value={stats.totalSuccesses}
                subtitle={`${stats.totalLaunches > 0 ? ((stats.totalSuccesses / stats.totalLaunches) * 100).toFixed(1) : 0}%`}
              />
              <StatCard
                label="Failed"
                value={stats.totalFailures}
              />
              <StatCard
                label="Upcoming"
                value={stats.upcomingCount}
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <LaunchesPerYearChart data={stats.yearlyStats} />
              <SuccessRateChart data={stats.yearlyStats} />
            </div>

            <DistributionChart
              successes={stats.totalSuccesses}
              failures={stats.totalFailures}
              upcoming={stats.upcomingCount}
            />
          </>
        ) : null}
      </Container>
    </Section>
  );
}
