"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import { Label, Text } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";

// TODO: Add filter presets (e.g. "Recent failures", "Starlink missions", "Crewed flights")
// for common filter combinations users frequently search for.
// TODO: Persist last-used filters in localStorage for returning users.

import type { LaunchFilters as LaunchFiltersType } from "@/modules/launches/types";
import { FilterContent } from "./FilterContent";
import { MobileFilterModal } from "./MobileFilterModal";

interface LaunchFiltersProps {
  filters: LaunchFiltersType;
  onChange: (filters: LaunchFiltersType) => void;
  totalResults?: number;
  children: ReactNode;
}

export function LaunchFilters({
  filters,
  onChange,
  totalResults,
  children,
}: LaunchFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.search);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (searchValue !== filters.search) {
        onChange({ ...filters, search: searchValue });
      }
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchValue, filters, onChange]);

  return (
    <div className="flex gap-6">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-20 z-20 space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs uppercase tracking-wider text-muted">
              Filters
            </Label>
            {totalResults !== undefined && (
              <Text as="span" size="xs" muted>
                {totalResults} {totalResults === 1 ? "result" : "results"}
              </Text>
            )}
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm overflow-visible">
            <FilterContent
              filters={filters}
              onChange={onChange}
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Mobile filter trigger */}
        <div className="lg:hidden flex items-center justify-between mb-4">
          <Text as="span" size="xs" muted>
            {totalResults !== undefined
              ? `${totalResults} ${totalResults === 1 ? "result" : "results"}`
              : ""}
          </Text>
          <Button
            variant="secondary"
            size="sm"
            icon={<AdjustmentsHorizontalIcon />}
            onClick={() => setMobileOpen(true)}
          >
            Filters
          </Button>
        </div>

        {children}
      </div>

      {/* Mobile modal */}
      <MobileFilterModal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        filters={filters}
        onChange={onChange}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        totalResults={totalResults}
      />
    </div>
  );
}
