import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { queryLaunches } from "@/modules/launches/api";
import {
  buildQuery,
  buildQueryOptions,
  parseFiltersFromParams,
} from "@/modules/launches/query";
import { LaunchesPageContent } from "@/components/launches/LaunchesPageContent";

// SSR + ISR: each URL variant (filters/sort/pagination) is server-rendered
// on first request, then cached for 1 hour. Subsequent requests for the same
// URL are served from cache until revalidation.
export const revalidate = 3600;

interface HomeProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const filters = parseFiltersFromParams(params);

  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: ["launches", filters],
    queryFn: () =>
      queryLaunches(buildQuery(filters), buildQueryOptions(filters, 1)),
    initialPageParam: 1,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <LaunchesPageContent initialFilters={filters} />
    </HydrationBoundary>
  );
}
