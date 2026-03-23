import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Heading, Text } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { RocketLaunchIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 rounded-full bg-brand/10 p-4">
        <RocketLaunchIcon className="h-12 w-12 text-brand" aria-hidden="true" />
      </div>
      <Heading as="h1" className="mb-2">
        404 — Lost in Space
      </Heading>
      <Text muted className="max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved to
        another orbit.
      </Text>
      <Link href="/">
        <Button variant="primary">Back to Launches</Button>
      </Link>
    </Container>
  );
}
