import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { getLaunchById } from "@/modules/launches/api";
import { getRocketById } from "@/modules/rockets/api";
import { getLaunchpadById } from "@/modules/launchpads/api";
import { LaunchDetailContent } from "@/components/launches/LaunchDetailContent";

// ISR: cache pages for 1 hour, launch data rarely changes
export const revalidate = 3600;

interface LaunchDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: LaunchDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const launch = await getLaunchById(id);
    return {
      title: `${launch.name} | SpaceX Explorer`,
      description:
        launch.details ??
        `Details for SpaceX ${launch.name} mission — flight #${launch.flight_number}.`,
      openGraph: {
        title: launch.name,
        description: launch.details ?? undefined,
        images: launch.links.patch.large
          ? [{ url: launch.links.patch.large }]
          : undefined,
      },
    };
  } catch {
    return { title: "Launch | SpaceX Explorer" };
  }
}

export default async function LaunchDetailPage({
  params,
}: LaunchDetailPageProps) {
  const { id } = await params;

  const queryClient = new QueryClient();

  // Prefetch launch data
  const launch = await queryClient.fetchQuery({
    queryKey: ["launch", id],
    queryFn: () => getLaunchById(id),
  });

  // Prefetch rocket and launchpad in parallel if launch data is available
  if (launch) {
    await Promise.allSettled([
      launch.rocket &&
        queryClient.prefetchQuery({
          queryKey: ["rocket", launch.rocket],
          queryFn: () => getRocketById(launch.rocket),
        }),
      launch.launchpad &&
        queryClient.prefetchQuery({
          queryKey: ["launchpad", launch.launchpad],
          queryFn: () => getLaunchpadById(launch.launchpad),
        }),
    ]);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <LaunchDetailContent id={id} />
    </HydrationBoundary>
  );
}
