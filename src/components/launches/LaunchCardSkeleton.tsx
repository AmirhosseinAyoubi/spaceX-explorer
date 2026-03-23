import { Skeleton } from "@/components/ui/Skeleton";

export function LaunchCardSkeleton() {
  return (
    <div
      className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden"
      role="status"
      aria-label="Loading launch"
      aria-busy="true"
    >

      <Skeleton className="h-44 w-full rounded-none" />

      <div className="px-4 pb-4 pt-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <div className="flex items-center gap-1.5">
          <Skeleton className="h-3 w-10" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    </div>
  );
}
