"use client";

import { useEffect, useRef } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { Label } from "@/components/ui/Typography";
import { IconButton } from "@/components/ui/IconButton";
import { Button } from "@/components/ui/Button";
import { FilterContent } from "./FilterContent";
import type { LaunchFilters } from "@/modules/launches/types";

interface MobileFilterModalProps {
  open: boolean;
  onClose: () => void;
  filters: LaunchFilters;
  onChange: (filters: LaunchFilters) => void;
  searchValue: string;
  onSearchChange: (v: string) => void;
  totalResults?: number;
}

export function MobileFilterModal({
  open,
  onClose,
  filters,
  onChange,
  searchValue,
  onSearchChange,
  totalResults,
}: MobileFilterModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeButtonRef.current?.focus(), 50);

      const handler = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", handler);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handler);
      };
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div
        className={clsx(
          "absolute inset-y-0 right-0 w-full max-w-sm bg-surface border-l border-border",
          "flex flex-col shadow-2xl",
          "animate-in slide-in-from-right duration-300",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <Label className="text-base">Filters</Label>
          <IconButton
            ref={closeButtonRef}
            icon={<XMarkIcon />}
            label="Close filters"
            variant="ghost"
            onClick={onClose}
          />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-4">
          <FilterContent
            filters={filters}
            onChange={onChange}
            searchValue={searchValue}
            onSearchChange={onSearchChange}
          />
        </div>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <Button
            variant="primary"
            className="w-full"
            onClick={onClose}
          >
            Show results
            {totalResults !== undefined && ` (${totalResults})`}
          </Button>
        </div>
      </div>
    </div>
  );
}
