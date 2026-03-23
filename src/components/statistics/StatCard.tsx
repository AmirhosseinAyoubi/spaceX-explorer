import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/Typography";

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
}

export function StatCard({ label, value, subtitle }: StatCardProps) {
  return (
    <Card padding="md" className="text-center">
      <Text size="xs" muted className="uppercase tracking-wider mb-1">
        {label}
      </Text>
      <Heading as="h3" className="text-3xl tabular-nums">
        {value}
      </Heading>
      {subtitle && (
        <Text size="xs" muted className="mt-1">
          {subtitle}
        </Text>
      )}
    </Card>
  );
}
