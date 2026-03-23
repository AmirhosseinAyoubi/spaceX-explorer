"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Typography";
import type { YearlyStats } from "@/modules/statistics/types";
import { CHART_COLORS, TOOLTIP_STYLE } from "./chartConfig";

interface LaunchesPerYearChartProps {
  data: YearlyStats[];
}

export function LaunchesPerYearChart({ data }: LaunchesPerYearChartProps) {
  return (
    <Card padding="md">
      <Heading as="h3" className="mb-4">
        Launches per Year
      </Heading>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "var(--color-muted)", fontSize: 12 }}
            axisLine={{ stroke: "var(--color-border)" }}
          />
          <YAxis
            tick={{ fill: "var(--color-muted)", fontSize: 12 }}
            axisLine={{ stroke: "var(--color-border)" }}
          />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend />
          <Bar
            dataKey="successes"
            name="Successful"
            fill={CHART_COLORS.success}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="failures"
            name="Failed"
            fill={CHART_COLORS.danger}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
