"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Heading, Text } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <Container className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 rounded-full bg-danger/10 p-4">
        <ExclamationTriangleIcon
          className="h-12 w-12 text-danger"
          aria-hidden="true"
        />
      </div>
      <Heading as="h1" className="mb-2">
        Something went wrong
      </Heading>
      <Text muted className="max-w-md mb-2">
        An unexpected error occurred. Our team has been notified.
      </Text>
      {error.digest && (
        <Text size="xs" muted className="font-mono mb-6">
          Error ID: {error.digest}
        </Text>
      )}
      <Button variant="primary" onClick={reset}>
        Try again
      </Button>
    </Container>
  );
}
