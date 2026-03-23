"use client";

import { useCallback } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { CustomSelect } from "@/components/ui/Select";
import { DatePicker } from "@/components/ui/DatePicker";
import { DEFAULT_FILTERS } from "@/modules/launches/query";
import type {
  LaunchFilters,
  LaunchStatus,
  LaunchResult,
  SortField,
} from "@/modules/launches/types";

const STATUS_OPTIONS = [
  { value: "all" as const, label: "All" },
  { value: "upcoming" as const, label: "Upcoming" },
  { value: "past" as const, label: "Past" },
];

const RESULT_OPTIONS = [
  { value: "all" as const, label: "All" },
  { value: "success" as const, label: "Success" },
  { value: "failure" as const, label: "Failed" },
];

const SORT_OPTIONS = [
  { value: "date_utc", label: "Date" },
  { value: "name", label: "Name" },
];

const DIRECTION_OPTIONS = [
  { value: "desc", label: "Newest first" },
  { value: "asc", label: "Oldest first" },
];

interface FilterContentProps {
  filters: LaunchFilters;
  onChange: (filters: LaunchFilters) => void;
  searchValue: string;
  onSearchChange: (v: string) => void;
}

export function FilterContent({
  filters,
  onChange,
  searchValue,
  onSearchChange,
}: FilterContentProps) {
  const updateFilter = useCallback(
    <K extends keyof LaunchFilters>(key: K, value: LaunchFilters[K]) => {
      onChange({ ...filters, [key]: value });
    },
    [filters, onChange],
  );

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Label className="mb-2">Search</Label>
        <Input
          inputSize="md"
          icon={<MagnifyingGlassIcon />}
          placeholder="Mission name..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search missions by name"
        />
      </div>

      {/* Status */}
      <div>
        <Label className="mb-2">Status</Label>
        <SegmentedControl
          options={STATUS_OPTIONS}
          value={filters.status}
          onChange={(v) => updateFilter("status", v as LaunchStatus)}
          size="sm"
          className="w-full"
        />
      </div>

      {/* Result */}
      <div>
        <Label className="mb-2">Result</Label>
        <SegmentedControl
          options={RESULT_OPTIONS}
          value={filters.result}
          onChange={(v) => updateFilter("result", v as LaunchResult)}
          size="sm"
          className="w-full"
        />
      </div>

      {/* Date range */}
      <div>
        <Label className="mb-2">Date range</Label>
        <div className="space-y-2">
          <DatePicker
            value={filters.dateFrom}
            onChange={(v) => updateFilter("dateFrom", v)}
            placeholder="From date"
          />
          <DatePicker
            value={filters.dateTo}
            onChange={(v) => updateFilter("dateTo", v)}
            placeholder="To date"
          />
        </div>
      </div>

      {/* Sort */}
      <div>
        <Label className="mb-2">Sort by</Label>
        <div className="space-y-2">
          <CustomSelect
            options={SORT_OPTIONS}
            value={filters.sortField}
            onChange={(v) => updateFilter("sortField", v as SortField)}
            size="sm"
            aria-label="Sort field"
          />
          <CustomSelect
            options={
              filters.sortField === "date_utc"
                ? DIRECTION_OPTIONS
                : [
                    { value: "asc", label: "A → Z" },
                    { value: "desc", label: "Z → A" },
                  ]
            }
            value={filters.sortDirection}
            onChange={(v) => updateFilter("sortDirection", v as "asc" | "desc")}
            size="sm"
            aria-label="Sort direction"
          />
        </div>
      </div>

      {/* Clear all */}
      <Button
        variant="ghost"
        size="sm"
        className="w-full"
        onClick={() => {
          onChange(DEFAULT_FILTERS);
          onSearchChange("");
        }}
      >
        Clear all filters
      </Button>
    </div>
  );
}
