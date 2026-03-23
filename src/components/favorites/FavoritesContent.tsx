"use client";

import { HeartIcon } from "@heroicons/react/24/outline";
import { useQueries } from "@tanstack/react-query";
import { getLaunchById } from "@/modules/launches/api";
import { useFavoritesStore, useFavoritesHydrated } from "@/stores/favorites";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { EmptyState } from "@/components/ui/EmptyState";
import { LaunchGrid } from "@/components/ui/LaunchGrid";
import { LaunchCard } from "@/components/launches/LaunchCard";
import { LaunchCardSkeleton } from "@/components/launches/LaunchCardSkeleton";
import type { Launch } from "@/modules/launches/types";

// TODO: Add drag-and-drop reordering for favorites list.
// TODO: Add sort/filter controls for favorites (by date, name, status).
// TODO: Add "select all" / bulk remove functionality.
export function FavoritesContent() {
  const hydrated = useFavoritesHydrated();
  const { ids } = useFavoritesStore();

  const queries = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["launch", id],
      queryFn: () => getLaunchById(id),
      staleTime: 5 * 60 * 1000,
    })),
  });

  const isLoading = !hydrated || queries.some((q) => q.isLoading);
  const launches = queries
    .filter((q) => q.isSuccess && q.data)
    .map((q) => q.data as Launch);

  return (
    <Section>
      <Container>
        <div className="mb-6">
          <Heading as="h1">Favorites</Heading>
          {hydrated && ids.length > 0 && (
            <Text muted size="sm" className="mt-1">
              {ids.length} {ids.length === 1 ? "launch" : "launches"} saved
            </Text>
          )}
        </div>

        {!hydrated ? (
          <LaunchGrid>
            {Array.from({ length: 4 }).map((_, i) => (
              <LaunchCardSkeleton key={i} />
            ))}
          </LaunchGrid>
        ) : ids.length === 0 ? (
          <EmptyState
            icon={<HeartIcon />}
            title="No favorites yet"
            description="Start exploring launches and save your favorites by clicking the heart icon."
            action={{ label: "Browse launches", onClick: () => window.location.href = "/" }}
          />
        ) : isLoading ? (
          <LaunchGrid>
            {ids.map((id) => (
              <LaunchCardSkeleton key={id} />
            ))}
          </LaunchGrid>
        ) : (
          <LaunchGrid>
            {launches.map((launch) => (
              <LaunchCard key={launch.id} launch={launch} />
            ))}
          </LaunchGrid>
        )}
      </Container>
    </Section>
  );
}
