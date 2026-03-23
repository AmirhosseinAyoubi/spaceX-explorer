import Image from "next/image";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { Heading, Text } from "@/components/ui/Typography";
import { IconButton } from "@/components/ui/IconButton";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import type { Launch } from "@/modules/launches/types";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

interface LaunchHeroProps {
  launch: Launch;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function LaunchHero({ launch, isFavorite, onToggleFavorite }: LaunchHeroProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 mb-8">
      {/* Patch */}
      <div className="shrink-0 w-36 h-36 sm:w-40 sm:h-40 rounded-xl bg-surface-hover flex items-center justify-center self-center sm:self-start border border-border">
        {launch.links.patch.large || launch.links.patch.small ? (
          <Image
            src={launch.links.patch.large || launch.links.patch.small!}
            alt={`${launch.name} mission patch`}
            width={160}
            height={160}
            className="object-contain p-3"
            priority
          />
        ) : (
          <Text size="sm" muted>
            No patch
          </Text>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <Heading as="h1">{launch.name}</Heading>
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
            size="md"
            onClick={onToggleFavorite}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge success={launch.success} upcoming={launch.upcoming} />
          <Badge>Flight #{launch.flight_number}</Badge>
        </div>

        <Text as="div" size="sm" muted className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4" aria-hidden="true" />
          <time dateTime={launch.date_utc}>{formatDate(launch.date_utc)}</time>
        </Text>

        {launch.details && (
          <Text muted className="leading-relaxed">
            {launch.details}
          </Text>
        )}

        {/* Failures */}
        {launch.failures.length > 0 && (
          <div className="rounded-lg bg-danger/10 border border-danger/20 p-3">
            <Text size="sm" weight="semibold" className="text-danger mb-1">
              Failure Details
            </Text>
            {launch.failures.map((f, i) => (
              <Text key={i} size="sm" muted>
                {f.reason}
                {f.altitude !== null && ` at ${f.altitude}km altitude`}
                {` (T+${f.time}s)`}
              </Text>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
