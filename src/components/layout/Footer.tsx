import { Container } from "@/components/ui/Container";
import { Text } from "@/components/ui/Typography";
import { ExternalLink } from "@/components/ui/NavLink";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-surface/40 mt-auto">
      <Container>
        <div className="flex flex-col items-center justify-between gap-2 py-6 sm:flex-row">
          <Text size="xs" muted>
            Data provided by the{" "}
            <ExternalLink href="https://github.com/r-spacex/SpaceX-API">
              SpaceX API
            </ExternalLink>
          </Text>
          <Text size="xs" muted>
            Built with Next.js, TypeScript &amp; TanStack Query
          </Text>
        </div>
      </Container>
    </footer>
  );
}
