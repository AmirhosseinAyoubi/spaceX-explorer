"use client";

import {
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react";
import { List, useListCallbackRef } from "react-window";
import { RocketLaunchIcon } from "@heroicons/react/24/outline";
import { useLaunches } from "@/modules/launches/hooks";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LaunchGrid } from "@/components/ui/LaunchGrid";
import type { LaunchFilters, Launch } from "@/modules/launches/types";
import { LaunchCard } from "./LaunchCard";
import { LaunchCardSkeleton } from "./LaunchCardSkeleton";

interface LaunchesListProps {
  filters: LaunchFilters;
  onTotalChange?: (total: number) => void;
  onClearFilters?: () => void;
}

const SKELETON_COUNT = 8;
const ROW_HEIGHT = 280;
const HEADER_HEIGHT = 64;


function getColumnCount(width: number): number {
  if (width >= 1280) return 4;
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

// TODO: Debounce the resize handler to reduce layout thrashing

function useColumnCount(): number {
  const [cols, setCols] = useState(() =>
    typeof window !== "undefined" ? getColumnCount(window.innerWidth) : 4,
  );

  useEffect(() => {
    const handle = () => setCols(getColumnCount(window.innerWidth));
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  return cols;
}


interface VirtualRowProps {
  launches: Launch[];
  columnCount: number;
  dataRowCount: number;
}

const ROW_STYLE_BASE: CSSProperties = {
  paddingTop: 12,
  paddingBottom: 16,
  paddingLeft: 4,
  paddingRight: 4,
};

function VirtualRow(
  props: VirtualRowProps & {
    index: number;
    style: CSSProperties;
    ariaAttributes: object;
  },
): ReactElement | null {
  const { index, style, launches, columnCount, dataRowCount } = props;

  const rowStyle: CSSProperties = {
    ...style,
    ...ROW_STYLE_BASE,
    display: "grid",
    gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
    gap: 16,
  };

  // Skeleton row at the bottom while loading next page
  if (index >= dataRowCount) {
    return (
      <div style={rowStyle}>
        {Array.from({ length: columnCount }).map((_, i) => (
          <LaunchCardSkeleton key={`skel-${i}`} />
        ))}
      </div>
    );
  }

  const start = index * columnCount;
  const items = launches.slice(start, start + columnCount);

  return (
    <div style={rowStyle}>
      {items.map((launch) => (
        <div key={launch.id} role="listitem">
          <LaunchCard launch={launch} />
        </div>
      ))}
    </div>
  );
}

export function LaunchesList({
  filters,
  onTotalChange,
  onClearFilters,
}: LaunchesListProps) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useLaunches(filters);

  const columnCount = useColumnCount();
  const [listApi, setListApi] = useListCallbackRef();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const totalDocs = data?.pages[0]?.totalDocs;
  useEffect(() => {
    if (totalDocs !== undefined) onTotalChange?.(totalDocs);
  }, [totalDocs, onTotalChange]);

  const launches = useMemo(
    () => data?.pages.flatMap((page) => page.docs) ?? [],
    [data],
  );

  const dataRowCount = Math.ceil(launches.length / columnCount);
  const totalRowCount = dataRowCount + (isFetchingNextPage ? 1 : 0);
  const totalHeight = totalRowCount * ROW_HEIGHT;

  // Trigger fetch when scrolling near bottom
  const handleRowsRendered = useCallback(
    (visible: { startIndex: number; stopIndex: number }) => {
      if (
        visible.stopIndex >= dataRowCount - 2 &&
        hasNextPage &&
        !isFetchingNextPage
      ) {
        fetchNextPage();
      }
    },
    [dataRowCount, hasNextPage, isFetchingNextPage, fetchNextPage],
  );


  useEffect(() => {
    const listEl = listApi?.element;
    const wrapper = wrapperRef.current;
    if (!listEl || !wrapper) return;

    const sync = () => {
      const wrapperTop = wrapper.getBoundingClientRect().top;
      const offset = Math.max(0, HEADER_HEIGHT - wrapperTop);
      listEl.scrollTop = offset;
      // Ensure react-window picks up the scroll change in all browsers
      listEl.dispatchEvent(new Event("scroll"));
    };

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    sync();
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [listApi]);

  if (isLoading) {
    return (
      <LaunchGrid>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <LaunchCardSkeleton key={i} />
        ))}
      </LaunchGrid>
    );
  }

  if (isError) {
    return (
      <ErrorState
        message={error?.message || "Failed to load launches."}
        onRetry={() => refetch()}
      />
    );
  }

  if (launches.length === 0) {
    return (
      <EmptyState
        icon={<RocketLaunchIcon />}
        title="No launches found"
        description="Try adjusting your filters or search query."
        action={
          onClearFilters
            ? { label: "Clear filters", onClick: onClearFilters }
            : undefined
        }
      />
    );
  }

  return (
    <div ref={wrapperRef} style={{ height: totalHeight }}>
      <div
        className="sticky"
        style={{
          top: HEADER_HEIGHT,
          height: `calc(100dvh - ${HEADER_HEIGHT}px)`,
        }}
      >
        <List<VirtualRowProps>
          listRef={setListApi}
          rowComponent={VirtualRow}
          rowCount={totalRowCount}
          rowHeight={ROW_HEIGHT}
          rowProps={{ launches, columnCount, dataRowCount }}
          overscanCount={4}
          onRowsRendered={handleRowsRendered}
          defaultHeight={600}
          style={{ height: "100%", overflowY: "hidden" }}
          role="list"
          aria-label="Launch results"
        />
      </div>
    </div>
  );
}
