"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Typography";
import type { YearlyStats } from "@/modules/statistics/types";
import { CHART_COLORS, TOOLTIP_STYLE } from "./chartConfig";

interface SuccessRateChartProps {
  data: YearlyStats[];
}

export function SuccessRateChart({ data }: SuccessRateChartProps) {
  return (
    <Card padding="md">
      <Heading as="h3" className="mb-4">
        Success Rate over Time
      </Heading>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "var(--color-muted)", fontSize: 12 }}
            axisLine={{ stroke: "var(--color-border)" }}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "var(--color-muted)", fontSize: 12 }}
            axisLine={{ stroke: "var(--color-border)" }}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(1)}%`, "Success Rate"]}
            contentStyle={TOOLTIP_STYLE}
          />
          <Line
            type="monotone"
            dataKey="successRate"
            name="Success Rate"
            stroke={CHART_COLORS.brand}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.brand, r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
