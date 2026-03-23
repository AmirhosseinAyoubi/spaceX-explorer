"use client";

import { useId, useRef, useLayoutEffect, useState, useEffect, useCallback } from "react";
import clsx from "clsx";

interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  size?: "sm" | "md";
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
  size = "md",
}: SegmentedControlProps<T>) {
  const groupId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const activeIndex = options.findIndex((o) => o.value === value);
    const activeBtn = container.children[activeIndex + 1] as HTMLElement | undefined;

    if (activeBtn) {
      setIndicator({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    }
  }, [value, options]);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const currentIndex = options.findIndex((o) => o.value === value);
      let nextIndex = -1;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nextIndex = (currentIndex + 1) % options.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        nextIndex = (currentIndex - 1 + options.length) % options.length;
      }

      if (nextIndex >= 0) {
        onChange(options[nextIndex].value);
        const container = containerRef.current;
        const btn = container?.children[nextIndex + 1] as HTMLElement | undefined;
        btn?.focus();
      }
    },
    [options, value, onChange],
  );

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      className={clsx(
        "relative inline-flex w-full rounded-xl bg-surface-alt p-1",
        className,
      )}
    >
      {/* Animated indicator */}
      <div
        className={clsx(
          "absolute top-1 bottom-1 rounded-lg bg-brand shadow-sm shadow-brand/20",
          mounted ? "transition-all duration-200 ease-out" : "",
        )}
        style={{ left: indicator.left, width: indicator.width }}
        aria-hidden="true"
      />

      {options.map((option) => {
        const isActive = option.value === value;
        const optionId = `${groupId}-${option.value}`;

        return (
          <button
            key={option.value}
            id={optionId}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={handleKeyDown}
            className={clsx(
              "relative z-10 flex-1 flex items-center justify-center gap-1.5 rounded-lg font-semibold cursor-pointer transition-colors duration-200",
              size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3 py-1.5 text-sm",
              isActive ? "text-white" : "text-muted hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
