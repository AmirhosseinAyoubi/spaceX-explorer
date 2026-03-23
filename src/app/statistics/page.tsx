import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { getAllLaunches } from "@/modules/launches/api";
import { computeStatistics } from "@/modules/statistics/compute";
import { StatisticsContent } from "@/components/statistics/StatisticsContent";

export const revalidate = 3600; // ISR: revalidate every hour

export default async function StatisticsPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["statistics"],
    queryFn: async () => {
      const launches = await getAllLaunches();
      return computeStatistics(launches);
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <StatisticsContent />
    </HydrationBoundary>
  );
}
