"use client";

import { useQuery } from "@tanstack/react-query";
import { getLaunchpadById } from "./api";

export function useLaunchpad(id: string | undefined) {
  return useQuery({
    queryKey: ["launchpad", id],
    queryFn: () => getLaunchpadById(id!),
    enabled: !!id,
  });
}
