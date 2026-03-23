import type { ReactNode } from "react";
import { Text } from "./Typography";

interface StatItemProps {
  label: string;
  children: ReactNode;
}

export function StatItem({ label, children }: StatItemProps) {
  return (
    <div>
      <Text size="xs" muted>
        {label}
      </Text>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}
