"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { StatusBadge } from "@/components/ui/Badge";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Typography";
import { useFavoritesStore, useIsFavorite } from "@/stores/favorites";
import type { Launch } from "@/modules/launches/types";

interface LaunchCardProps {
  launch: Launch;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

// TODO: Add countdown timer for upcoming launches (days/hours/minutes to launch).
// TODO: Show rocket name as a secondary label (requires joining with /rockets/:id).
export const LaunchCard = memo(function LaunchCard({ launch }: LaunchCardProps) {
  const isFavorite = useIsFavorite(launch.id);
  const toggle = useFavoritesStore((s) => s.toggle);

  return (
    <div className="group relative animate-fade-in">
      <Link
        href={`/launches/${launch.id}`}
        className="block"
        aria-label={`View details for ${launch.name}`}
      >
        <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-sm will-change-transform transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-brand/10 group-hover:border-brand/25">
          {/* Patch image area */}
          <div className="relative h-44 patch-gradient flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
              <div className="absolute top-4 left-6 h-1 w-1 rounded-full bg-foreground" />
              <div className="absolute top-12 right-10 h-0.5 w-0.5 rounded-full bg-foreground" />
              <div className="absolute bottom-16 left-16 h-0.5 w-0.5 rounded-full bg-foreground" />
              <div className="absolute top-8 right-1/3 h-1 w-1 rounded-full bg-foreground" />
              <div className="absolute bottom-8 right-8 h-0.5 w-0.5 rounded-full bg-foreground" />
            </div>

            {launch.links.patch.small ? (
              <Image
                src={launch.links.patch.small}
                alt={`${launch.name} mission patch`}
                width={120}
                height={120}
                loading="lazy"
                className="relative z-10 object-contain p-4 drop-shadow-md will-change-transform transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110"
              />
            ) : (
              <div className="relative z-10 flex flex-col items-center gap-2 text-muted/40">
                <svg
                  className="h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.93 14.93 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.93 14.93 0 0 0-2.58 5.841M7.5 16.5l-3-3m0 0l3-3m-3 3h18"
                  />
                </svg>
                <Text as="span" size="xs" className="text-[10px] font-medium uppercase tracking-widest text-muted/30">
                  No Patch
                </Text>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface to-transparent" />
          </div>

          {/* Content */}
          <div className="px-4 pb-4 pt-3 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <Text
                as="h3"
                size="sm"
                weight="semibold"
                className="line-clamp-1 group-hover:text-brand transition-colors duration-300"
              >
                {launch.name}
              </Text>
              <StatusBadge success={launch.success} upcoming={launch.upcoming} />
            </div>

            <Text as="div" size="xs" muted className="flex items-center gap-1.5">
              <Text as="span" size="xs" muted weight="normal" className="font-mono tabular-nums">
                #{launch.flight_number}
              </Text>
              <Text as="span" size="xs" className="text-border">
                /
              </Text>
              <Text as="span" size="xs" muted>
                {formatDate(launch.date_utc)}
              </Text>
            </Text>
          </div>
        </div>
      </Link>

      {/* Favorite button */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 ease-out">
        <IconButton
          icon={
            isFavorite ? (
              <HeartSolid className="text-danger" />
            ) : (
              <HeartOutline />
            )
          }
          label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          variant="secondary"
          size="sm"
          className="shadow-lg bg-surface/95 backdrop-blur-sm border-border/50"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle(launch.id);
          }}
        />
      </div>
    </div>
  );
});
