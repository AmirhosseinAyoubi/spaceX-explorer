"use client";

import { useQuery } from "@tanstack/react-query";
import { getRocketById } from "./api";

export function useRocket(id: string | undefined) {
  return useQuery({
    queryKey: ["rocket", id],
    queryFn: () => getRocketById(id!),
    enabled: !!id,
  });
}
