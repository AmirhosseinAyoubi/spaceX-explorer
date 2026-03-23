"use client";

import { useCallback, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Typography";
import { Section } from "@/components/ui/Section";
import { LaunchFilters } from "@/components/launches/LaunchFilters";
import { LaunchesList } from "@/components/launches/LaunchesList";
import { DEFAULT_FILTERS } from "@/modules/launches/query";
import type { LaunchFilters as LaunchFiltersType } from "@/modules/launches/types";

const PARAM_KEYS: (keyof LaunchFiltersType)[] = [
  "status",
  "result",
  "search",
  "dateFrom",
  "dateTo",
  "sortField",
  "sortDirection",
];

interface LaunchesPageContentProps {
  initialFilters: LaunchFiltersType;
}

export function LaunchesPageContent({ initialFilters }: LaunchesPageContentProps) {
  const [filters, setFiltersState] = useState<LaunchFiltersType>(initialFilters);
  const [totalResults, setTotalResults] = useState<number | undefined>();
  const router = useRouter();
  const pathname = usePathname();

  const setFilters = useCallback(
    (newFilters: LaunchFiltersType) => {
      setFiltersState(newFilters);

      // Sync to URL
      const params = new URLSearchParams();
      for (const key of PARAM_KEYS) {
        const val = newFilters[key];
        if (val && val !== DEFAULT_FILTERS[key]) {
          params.set(key, val);
        }
      }
      const qs = params.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, pathname],
  );

  const handleTotalChange = useCallback((total: number) => {
    setTotalResults(total);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, [setFilters]);

  return (
    <Section>
      <Container>
        <Heading as="h1" className="mb-6">
          Launches
        </Heading>
        <LaunchFilters
          filters={filters}
          onChange={setFilters}
          totalResults={totalResults}
        >
          <LaunchesList
            filters={filters}
            onTotalChange={handleTotalChange}
            onClearFilters={handleClearFilters}
          />
        </LaunchFilters>
      </Container>
    </Section>
  );
}
