import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { Heading, Text } from "./Typography";
import { Button } from "./Button";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the data. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
      role="alert"
    >
      <div className="mb-4 rounded-full bg-danger/10 p-3">
        <ExclamationTriangleIcon className="h-8 w-8 text-danger" aria-hidden="true" />
      </div>
      <Heading as="h3" className="mb-1">{title}</Heading>
      <Text size="sm" muted className="max-w-sm mb-4">{message}</Text>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
