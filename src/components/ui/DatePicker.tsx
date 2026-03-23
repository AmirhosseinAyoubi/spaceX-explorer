"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { DayPicker } from "react-day-picker";
import clsx from "clsx";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Text } from "./Typography";

interface DatePickerProps {
  value: string; // YYYY-MM-DD or ""
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

type PickerView = "days" | "months" | "years";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const MIN_YEAR = 2006;
const MAX_YEAR = 2030;

function formatDisplay(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function toDateValue(dateStr: string): Date | undefined {
  if (!dateStr) return undefined;
  return new Date(dateStr + "T00:00:00");
}

function toStringValue(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function NavButton({
  direction,
  onClick,
  label,
}: {
  direction: "left" | "right";
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="h-7 w-7 flex items-center justify-center rounded-md text-muted hover:text-foreground hover:bg-surface-hover transition-colors"
    >
      {direction === "left" ? (
        <ChevronLeftIcon className="h-4 w-4" />
      ) : (
        <ChevronRightIcon className="h-4 w-4" />
      )}
    </button>
  );
}

function MonthGrid({
  year,
  currentMonth,
  onSelect,
}: {
  year: number;
  currentMonth: number;
  onSelect: (month: number) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-1.5 p-1">
      {MONTH_NAMES.map((name, i) => (
        <button
          key={name}
          type="button"
          onClick={() => onSelect(i)}
          className={clsx(
            "rounded-lg px-3 py-2 text-sm transition-colors",
            i === currentMonth && year === new Date().getFullYear()
              ? "bg-brand/10 text-brand font-medium"
              : "text-foreground hover:bg-surface-hover",
          )}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

function YearGrid({
  decadeStart,
  currentYear,
  onSelect,
}: {
  decadeStart: number;
  currentYear: number;
  onSelect: (year: number) => void;
}) {
  const years = Array.from({ length: 12 }, (_, i) => decadeStart + i);

  return (
    <div className="grid grid-cols-3 gap-1.5 p-1">
      {years.map((y) => (
        <button
          key={y}
          type="button"
          disabled={y < MIN_YEAR || y > MAX_YEAR}
          onClick={() => onSelect(y)}
          className={clsx(
            "rounded-lg px-3 py-2 text-sm transition-colors",
            y < MIN_YEAR || y > MAX_YEAR
              ? "text-muted/30 cursor-not-allowed"
              : y === currentYear
                ? "bg-brand/10 text-brand font-medium"
                : "text-foreground hover:bg-surface-hover",
          )}
        >
          {y}
        </button>
      ))}
    </div>
  );
}

function DatePicker({
  value,
  onChange,
  placeholder = "Select date",
  className,
  id,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<PickerView>("days");
  const [displayMonth, setDisplayMonth] = useState<Date>(
    () => toDateValue(value) ?? new Date(),
  );
  const [decadeStart, setDecadeStart] = useState(
    () => Math.floor((toDateValue(value) ?? new Date()).getFullYear() / 12) * 12,
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = toDateValue(value);

  // Reset view when closing
  const close = useCallback(() => {
    setOpen(false);
    setView("days");
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        close();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, close]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, close]);

  const handleMonthSelect = (month: number) => {
    setDisplayMonth(new Date(displayMonth.getFullYear(), month, 1));
    setView("days");
  };

  const handleYearSelect = (year: number) => {
    setDisplayMonth(new Date(year, displayMonth.getMonth(), 1));
    setView("months");
  };

  const monthLabel = displayMonth.toLocaleString("en-US", { month: "long" });
  const yearLabel = displayMonth.getFullYear();

  return (
    <div ref={containerRef} className={clsx("relative", className)}>
      <button
        id={id}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        className={clsx(
          "flex w-full items-center gap-2 rounded-xl border px-3 h-9 text-sm cursor-pointer",
          "transition-all duration-200 ease-out",
          "bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand",
          open
            ? "border-brand ring-2 ring-brand/50"
            : "border-border hover:border-muted/70",
          value ? "text-foreground" : "text-muted",
        )}
      >
        <CalendarIcon
          className="h-4 w-4 text-muted shrink-0"
          aria-hidden="true"
        />
        <Text as="span" size="sm" className="flex-1 text-left truncate">
          {value ? formatDisplay(value) : placeholder}
        </Text>
        {value && (
          <span
            role="button"
            tabIndex={0}
            aria-label="Clear date"
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                onChange("");
              }
            }}
            className="text-muted hover:text-foreground transition-colors"
          >
            <XMarkIcon className="h-3.5 w-3.5" />
          </span>
        )}
      </button>

      {open && (
        <div className="absolute top-full left-0 z-50 mt-1 rounded-xl border border-border bg-surface shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-border">
            <NavButton
              direction="left"
              label={
                view === "days"
                  ? "Previous month"
                  : view === "months"
                    ? "Previous year"
                    : "Previous years"
              }
              onClick={() => {
                if (view === "days") {
                  setDisplayMonth(
                    new Date(displayMonth.getFullYear(), displayMonth.getMonth() - 1, 1),
                  );
                } else if (view === "months") {
                  setDisplayMonth(
                    new Date(displayMonth.getFullYear() - 1, displayMonth.getMonth(), 1),
                  );
                } else {
                  setDecadeStart((d) => d - 12);
                }
              }}
            />

            <div className="flex items-center gap-1">
              {view === "days" && (
                <>
                  <button
                    type="button"
                    onClick={() => setView("months")}
                    className="text-sm font-semibold text-foreground hover:text-brand transition-colors px-1.5 py-0.5 rounded-md hover:bg-surface-hover"
                  >
                    {monthLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDecadeStart(
                        Math.floor(displayMonth.getFullYear() / 12) * 12,
                      );
                      setView("years");
                    }}
                    className="text-sm font-semibold text-foreground hover:text-brand transition-colors px-1.5 py-0.5 rounded-md hover:bg-surface-hover"
                  >
                    {yearLabel}
                  </button>
                </>
              )}
              {view === "months" && (
                <button
                  type="button"
                  onClick={() => {
                    setDecadeStart(
                      Math.floor(displayMonth.getFullYear() / 12) * 12,
                    );
                    setView("years");
                  }}
                  className="text-sm font-semibold text-foreground hover:text-brand transition-colors px-1.5 py-0.5 rounded-md hover:bg-surface-hover"
                >
                  {yearLabel}
                </button>
              )}
              {view === "years" && (
                <Text as="span" size="sm" className="font-semibold text-foreground">
                  {decadeStart} – {decadeStart + 11}
                </Text>
              )}
            </div>

            <NavButton
              direction="right"
              label={
                view === "days"
                  ? "Next month"
                  : view === "months"
                    ? "Next year"
                    : "Next years"
              }
              onClick={() => {
                if (view === "days") {
                  setDisplayMonth(
                    new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1, 1),
                  );
                } else if (view === "months") {
                  setDisplayMonth(
                    new Date(displayMonth.getFullYear() + 1, displayMonth.getMonth(), 1),
                  );
                } else {
                  setDecadeStart((d) => d + 12);
                }
              }}
            />
          </div>

          <div className="p-2">
            {view === "days" && (
              <DayPicker
                mode="single"
                selected={selected}
                month={displayMonth}
                onMonthChange={setDisplayMonth}
                onSelect={(date) => {
                  if (date) {
                    onChange(toStringValue(date));
                    close();
                  }
                }}
                showOutsideDays
                hideNavigation
                classNames={{
                  root: "text-sm",
                  months: "flex flex-col",
                  month_caption: "sr-only",
                  weekdays: "flex",
                  weekday:
                    "w-9 text-center text-xs font-medium text-muted py-1",
                  week: "flex",
                  day: "w-9 h-9 flex items-center justify-center",
                  day_button:
                    "w-9 h-9 rounded-lg text-sm text-foreground hover:bg-surface-hover transition-colors cursor-pointer",
                  selected:
                    "!bg-brand !text-white font-semibold rounded-lg",
                  today: "bg-brand/10 text-brand font-medium rounded-lg",
                  outside: "text-muted/40",
                  disabled: "text-muted/30 cursor-not-allowed",
                }}
              />
            )}

            {view === "months" && (
              <MonthGrid
                year={displayMonth.getFullYear()}
                currentMonth={displayMonth.getMonth()}
                onSelect={handleMonthSelect}
              />
            )}

            {view === "years" && (
              <YearGrid
                decadeStart={decadeStart}
                currentYear={displayMonth.getFullYear()}
                onSelect={handleYearSelect}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export { DatePicker };
export type { DatePickerProps };
