"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { useLaunch } from "@/modules/launches/hooks";
import { useRocket } from "@/modules/rockets/hooks";
import { useLaunchpad } from "@/modules/launchpads/hooks";
import { useFavoritesStore, useIsFavorite } from "@/stores/favorites";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { ErrorState } from "@/components/ui/ErrorState";
import { LaunchDetailSkeleton } from "./detail/LaunchDetailSkeleton";
import { LaunchHero } from "./detail/LaunchHero";
import { LaunchLinks } from "./detail/LaunchLinks";
import { RocketCard } from "./detail/RocketCard";
import { LaunchpadCard } from "./detail/LaunchpadCard";
import { ImageGallery } from "./ImageGallery";

interface LaunchDetailContentProps {
  id: string;
}

// TODO: Add crew member details section when crew data is available.
// TODO: Add core reuse history (number of flights, landing outcomes) from /cores/:id.
// TODO: Add payload details (orbit, mass, customers) from /payloads/:id.
// TODO: Add "next/previous launch" navigation for sequential browsing.
export function LaunchDetailContent({ id }: LaunchDetailContentProps) {
  const { data: launch, isLoading, isError, error, refetch } = useLaunch(id);
  const { data: rocket } = useRocket(launch?.rocket);
  const { data: launchpad } = useLaunchpad(launch?.launchpad);
  const toggle = useFavoritesStore((s) => s.toggle);
  const isFavorite = useIsFavorite(id);

  if (isLoading) return <LaunchDetailSkeleton />;

  if (isError || !launch) {
    return (
      <Section>
        <Container size="md">
          <ErrorState
            message={error?.message || "Failed to load launch details."}
            onRetry={() => refetch()}
          />
        </Container>
      </Section>
    );
  }

  const flickrImages = [
    ...launch.links.flickr.original,
    ...launch.links.flickr.small,
  ];

  return (
    <Section>
      <Container size="md">
        {/* Back nav */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 mb-6"
        >
          <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
          <Text as="span" size="sm" muted className="hover:text-foreground transition-colors">
            Back to launches
          </Text>
        </Link>

        <LaunchHero
          launch={launch}
          isFavorite={isFavorite}
          onToggleFavorite={() => toggle(launch.id)}
        />

        <LaunchLinks links={launch.links} />

        {/* Rocket & Launchpad */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <RocketCard rocket={rocket} />
          <LaunchpadCard launchpad={launchpad} />
        </div>

        {/* Image gallery */}
        {flickrImages.length > 0 && (
          <div>
            <Heading as="h3" className="mb-4">
              Gallery
            </Heading>
            <ImageGallery images={flickrImages} alt={launch.name} />
          </div>
        )}
      </Container>
    </Section>
  );
}
