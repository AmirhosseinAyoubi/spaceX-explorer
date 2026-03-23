"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Typography";
import { TOOLTIP_STYLE } from "./chartConfig";

const PIE_COLORS = ["#4f7df9", "#22c55e", "#ef4444", "#f59e0b"];

interface DistributionChartProps {
  successes: number;
  failures: number;
  upcoming: number;
}

export function DistributionChart({ successes, failures, upcoming }: DistributionChartProps) {
  const data = [
    { name: "Successful", value: successes },
    { name: "Failed", value: failures },
    { name: "Upcoming", value: upcoming },
  ];

  return (
    <Card padding="md">
      <Heading as="h3" className="mb-4">
        Overall Distribution
      </Heading>
      <div className="flex items-center justify-center">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
              label={({ name, percent }) =>
                `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
              }
            >
              {data.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i]} />
              ))}
            </Pie>
            <Tooltip contentStyle={TOOLTIP_STYLE} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
