import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/Typography";
import { SkeletonText } from "@/components/ui/Skeleton";
import { StatItem } from "@/components/ui/StatItem";
import type { Rocket } from "@/modules/rockets/types";

interface RocketCardProps {
  rocket?: Rocket;
}

export function RocketCard({ rocket }: RocketCardProps) {
  return (
    <Card padding="md">
      <Heading as="h3" className="mb-3">
        Rocket
      </Heading>
      {rocket ? (
        <div className="space-y-2">
          <Text weight="semibold">{rocket.name}</Text>
          <Text size="sm" muted>
            {rocket.description}
          </Text>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <StatItem label="Height">
              <Text size="sm" weight="medium">
                {rocket.height.meters}m
              </Text>
            </StatItem>
            <StatItem label="Mass">
              <Text size="sm" weight="medium">
                {rocket.mass.kg?.toLocaleString()}kg
              </Text>
            </StatItem>
            <StatItem label="Success Rate">
              <Text size="sm" weight="medium">
                {rocket.success_rate_pct}%
              </Text>
            </StatItem>
            <StatItem label="Cost/Launch">
              <Text size="sm" weight="medium">
                ${(rocket.cost_per_launch / 1e6).toFixed(0)}M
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
