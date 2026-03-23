import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";

export function LaunchDetailSkeleton() {
  return (
    <Section>
      <Container size="md">
        <Skeleton className="h-6 w-24 mb-6" />
        <div className="flex flex-col sm:flex-row gap-6 mb-8">
          <Skeleton className="h-40 w-40 rounded-xl shrink-0" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <SkeletonText lines={3} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </Container>
    </Section>
  );
}
