import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { SkeletonText } from "@/components/ui/Skeleton";
import { StatItem } from "@/components/ui/StatItem";
import type { Launchpad } from "@/modules/launchpads/types";

interface LaunchpadCardProps {
  launchpad?: Launchpad;
}

export function LaunchpadCard({ launchpad }: LaunchpadCardProps) {
  return (
    <Card padding="md">
      <Heading as="h3" className="mb-3">
        Launchpad
      </Heading>
      {launchpad ? (
        <div className="space-y-2">
          <Text weight="semibold">{launchpad.name}</Text>
          <Text size="sm" muted>
            {launchpad.full_name}
          </Text>
          <Text size="sm" muted>
            {launchpad.locality}, {launchpad.region}
          </Text>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <StatItem label="Status">
              <Badge
                variant={launchpad.status === "active" ? "success" : "default"}
              >
                {launchpad.status}
              </Badge>
            </StatItem>
            <StatItem label="Launches">
              <Text size="sm" weight="medium">
                {launchpad.launch_successes}/{launchpad.launch_attempts}
              </Text>
            </StatItem>
          </div>
        </div>
      ) : (
        <SkeletonText lines={4} />
      )}
    </Card>
  );
}
