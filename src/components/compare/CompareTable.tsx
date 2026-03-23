"use client";

import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Typography";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Launch } from "@/modules/launches/types";
import type { Rocket } from "@/modules/rockets/types";
import type { Launchpad } from "@/modules/launchpads/types";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function CompareRow({
  label,
  left,
  right,
}: {
  label: string;
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center py-3 border-b border-border/50 last:border-0">
      <div className="text-sm text-right">{left}</div>
      <Text size="xs" muted className="w-24 text-center shrink-0">
        {label}
      </Text>
      <div className="text-sm">{right}</div>
    </div>
  );
}

function PatchImage({
  launch,
  align,
}: {
  launch: Launch;
  align: "left" | "right";
}) {
  return (
    <div className={`flex ${align === "left" ? "justify-end" : "justify-start"}`}>
      {launch.links.patch.small ? (
        <Image
          src={launch.links.patch.small}
          alt={launch.name}
          width={80}
          height={80}
          className="object-contain"
        />
      ) : (
        <div className="h-20 w-20 rounded-lg bg-surface-alt flex items-center justify-center">
          <Text size="xs" muted>No patch</Text>
        </div>
      )}
    </div>
  );
}

interface CompareTableProps {
  left: {
    launch: Launch;
    rocket?: Rocket;
    launchpad?: Launchpad;
  };
  right: {
    launch: Launch;
    rocket?: Rocket;
    launchpad?: Launchpad;
  };
}

// TODO: Highlight "winning" values (e.g. higher success rate, lower cost)
// with subtle color coding to make differences more scannable.
// TODO: Add payload comparison data (orbit, mass) when payload IDs are available.
export function CompareTable({ left, right }: CompareTableProps) {
  return (
    <Card padding="md">
      {/* Patches */}
      <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center mb-6">
        <PatchImage launch={left.launch} align="left" />
        <Text muted className="text-center">vs</Text>
        <PatchImage launch={right.launch} align="right" />
      </div>

      <CompareRow
        label="Name"
        left={<Text weight="semibold">{left.launch.name}</Text>}
        right={<Text weight="semibold">{right.launch.name}</Text>}
      />
      <CompareRow
        label="Date"
        left={formatDate(left.launch.date_utc)}
        right={formatDate(right.launch.date_utc)}
      />
      <CompareRow
        label="Flight #"
        left={<Badge>#{left.launch.flight_number}</Badge>}
        right={<Badge>#{right.launch.flight_number}</Badge>}
      />
      <CompareRow
        label="Status"
        left={<StatusBadge success={left.launch.success} upcoming={left.launch.upcoming} />}
        right={<StatusBadge success={right.launch.success} upcoming={right.launch.upcoming} />}
      />
      <CompareRow
        label="Rocket"
        left={left.rocket?.name ?? <Skeleton className="h-4 w-20" />}
        right={right.rocket?.name ?? <Skeleton className="h-4 w-20" />}
      />
      <CompareRow
        label="Launchpad"
        left={left.launchpad?.name ?? <Skeleton className="h-4 w-24" />}
        right={right.launchpad?.name ?? <Skeleton className="h-4 w-24" />}
      />
      {(left.rocket && right.rocket) && (
        <>
          <CompareRow
            label="Success Rate"
            left={`${left.rocket.success_rate_pct}%`}
            right={`${right.rocket.success_rate_pct}%`}
          />
          <CompareRow
            label="Cost/Launch"
            left={`$${(left.rocket.cost_per_launch / 1e6).toFixed(0)}M`}
            right={`$${(right.rocket.cost_per_launch / 1e6).toFixed(0)}M`}
          />
        </>
      )}
      {(left.launch.details || right.launch.details) && (
        <CompareRow
          label="Details"
          left={<Text size="sm" muted>{left.launch.details ?? "—"}</Text>}
          right={<Text size="sm" muted>{right.launch.details ?? "—"}</Text>}
        />
      )}
    </Card>
  );
}
