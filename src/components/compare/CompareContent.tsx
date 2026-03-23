"use client";

import { useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";
import { useLaunchFull } from "@/modules/compare/hooks";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/Typography";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { LaunchPicker } from "./LaunchPicker";
import { CompareTable } from "./CompareTable";

// TODO: Add a swap button to quickly exchange Launch A and Launch B.
// TODO: Support comparing more than 2 launches (multi-launch comparison table).
// TODO: Add a "share comparison" button that copies the current URL to clipboard.
export function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const ids = searchParams.get("ids")?.split(",").filter(Boolean) ?? [];
  const leftId = ids[0] ?? null;
  const rightId = ids[1] ?? null;

  const updateUrl = useCallback(
    (left: string | null, right: string | null) => {
      const parts = [left, right].filter(Boolean);
      const params = new URLSearchParams();
      if (parts.length > 0) params.set("ids", parts.join(","));
      const qs = params.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, pathname],
  );

  const left = useLaunchFull(leftId);
  const right = useLaunchFull(rightId);

  const hasBoth = left.launch && right.launch;

  return (
    <Section>
      <Container size="md">
        <Heading as="h1" className="mb-6">
          Compare Launches
        </Heading>

        {/* Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-start mb-8">
          <div>
            <Text size="xs" muted className="mb-1.5 uppercase tracking-wider">
              Launch A
            </Text>
            <LaunchPicker
              selectedId={leftId}
              onSelect={(id) => updateUrl(id, rightId)}
              excludeId={rightId}
            />
          </div>

          <div className="hidden sm:flex items-center justify-center pt-6">
            <ArrowsRightLeftIcon className="h-5 w-5 text-muted" aria-hidden="true" />
          </div>

          <div>
            <Text size="xs" muted className="mb-1.5 uppercase tracking-wider">
              Launch B
            </Text>
            <LaunchPicker
              selectedId={rightId}
              onSelect={(id) => updateUrl(leftId, id)}
              excludeId={leftId}
            />
          </div>
        </div>

        {/* Loading */}
        {(left.isLoading || right.isLoading) && leftId && rightId && (
          <Card padding="md">
            <div className="space-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
          </Card>
        )}

        {/* Comparison table */}
        {hasBoth && (
          <CompareTable
            left={{ launch: left.launch!, rocket: left.rocket, launchpad: left.launchpad }}
            right={{ launch: right.launch!, rocket: right.rocket, launchpad: right.launchpad }}
          />
        )}

        {/* Empty state */}
        {!leftId && !rightId && (
          <EmptyState
            icon={<ArrowsRightLeftIcon />}
            title="Select two launches"
            description="Search and pick two launches above to compare them side-by-side."
          />
        )}
      </Container>
    </Section>
  );
}
