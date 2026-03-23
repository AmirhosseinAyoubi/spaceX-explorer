"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { getAllLaunches } from "@/modules/launches/api";
import { Text } from "@/components/ui/Typography";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";

interface LaunchPickerProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  excludeId: string | null;
}

export function LaunchPicker({
  selectedId,
  onSelect,
  excludeId,
}: LaunchPickerProps) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { data: allLaunches } = useQuery({
    queryKey: ["launches-all"],
    queryFn: ({ signal }) => getAllLaunches(signal),
    staleTime: 5 * 60 * 1000,
  });

  const filtered = useMemo(() => {
    if (!allLaunches || !search.trim()) return [];
    const q = search.toLowerCase();
    return allLaunches
      .filter(
        (l) =>
          l.id !== excludeId &&
          l.name.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [allLaunches, search, excludeId]);

  const selected = allLaunches?.find((l) => l.id === selectedId);

  const selectItem = useCallback(
    (id: string) => {
      onSelect(id);
      setSearch("");
      setOpen(false);
      setActiveIndex(-1);
    },
    [onSelect],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!open || filtered.length === 0) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((i) => (i < filtered.length - 1 ? i + 1 : 0));
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((i) => (i > 0 ? i - 1 : filtered.length - 1));
          break;
        case "Enter":
          e.preventDefault();
          if (activeIndex >= 0 && filtered[activeIndex]) {
            selectItem(filtered[activeIndex].id);
          }
          break;
        case "Escape":
          e.preventDefault();
          setOpen(false);
          setActiveIndex(-1);
          break;
      }
    },
    [open, filtered, activeIndex, selectItem],
  );

  if (selected) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
        <Text size="sm" weight="medium" className="flex-1 truncate">
          {selected.name}
        </Text>
        <IconButton
          icon={<XMarkIcon />}
          label="Remove selection"
          variant="ghost"
          size="sm"
          onClick={() => {
            onSelect(null);
            setSearch("");
          }}
        />
      </div>
    );
  }

  const activeId = activeIndex >= 0 && filtered[activeIndex]
    ? `launch-option-${filtered[activeIndex].id}`
    : undefined;

  return (
    <div className="relative">
      <Input
        inputSize="md"
        placeholder="Search launches..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          setTimeout(() => setOpen(false), 150);
        }}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-label="Search launches to compare"
        aria-expanded={open && filtered.length > 0}
        aria-controls="launch-listbox"
        aria-activedescendant={activeId}
        autoComplete="off"
      />
      {open && filtered.length > 0 && (
        <ul
          id="launch-listbox"
          role="listbox"
          aria-label="Search results"
          className="absolute top-full left-0 z-50 mt-1 w-full rounded-xl border border-border bg-surface py-1 shadow-xl max-h-60 overflow-auto"
        >
          {filtered.map((launch, index) => (
            <li
              key={launch.id}
              id={`launch-option-${launch.id}`}
              role="option"
              aria-selected={index === activeIndex}
              onClick={() => selectItem(launch.id)}
              className={`flex items-center justify-between px-3 py-2 cursor-pointer text-sm transition-colors ${
                index === activeIndex
                  ? "bg-surface-hover text-foreground"
                  : "hover:bg-surface-hover"
              }`}
            >
              <Text as="span" size="sm" className="truncate">
                {launch.name}
              </Text>
              <Text as="span" size="xs" muted className="ml-2 shrink-0">
                #{launch.flight_number}
              </Text>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
