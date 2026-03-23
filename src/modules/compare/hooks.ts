"use client";

import { useQuery } from "@tanstack/react-query";
import { getLaunchById } from "@/modules/launches/api";
import { getRocketById } from "@/modules/rockets/api";
import { getLaunchpadById } from "@/modules/launchpads/api";
import type { Launch } from "@/modules/launches/types";
import type { Rocket } from "@/modules/rockets/types";
import type { Launchpad } from "@/modules/launchpads/types";

export function useLaunchFull(id: string | null) {
  const launch = useQuery({
    queryKey: ["launch", id],
    queryFn: ({ signal }) => getLaunchById(id!, signal),
    enabled: !!id,
  });

  const rocket = useQuery({
    queryKey: ["rocket", launch.data?.rocket],
    queryFn: ({ signal }) => getRocketById(launch.data!.rocket, signal),
    enabled: !!launch.data?.rocket,
  });

  const launchpad = useQuery({
    queryKey: ["launchpad", launch.data?.launchpad],
    queryFn: ({ signal }) => getLaunchpadById(launch.data!.launchpad, signal),
    enabled: !!launch.data?.launchpad,
  });

  return {
    launch: launch.data as Launch | undefined,
    rocket: rocket.data as Rocket | undefined,
    launchpad: launchpad.data as Launchpad | undefined,
    isLoading: launch.isLoading,
  };
}
