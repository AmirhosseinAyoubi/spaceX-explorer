import type { ReactNode } from "react";
import { Heading, Text } from "./Typography";
import { Button } from "./Button";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center" role="status">
      {icon && (
        <div className="mb-4 text-muted [&>svg]:h-12 [&>svg]:w-12" aria-hidden="true">
          {icon}
        </div>
      )}
      <Heading as="h3" className="mb-1">{title}</Heading>
      {description && (
        <Text size="sm" muted className="max-w-sm">{description}</Text>
      )}
      {action && (
        <Button
          variant="secondary"
          size="sm"
          onClick={action.onClick}
          className="mt-4"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
