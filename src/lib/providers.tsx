"use client";

import dynamic from "next/dynamic";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { type ReactNode, useState, useCallback, useEffect } from "react";
import { ApiError } from "./api-client";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import { ThemeProvider } from "@/components/ui/ThemeToggle";

const ReactQueryDevtools = dynamic(
  () =>
    import("@tanstack/react-query-devtools").then((m) => m.ReactQueryDevtools),
  { ssr: false },
);

function makeQueryClient(onError?: (error: Error) => void): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 24 * 60 * 60 * 1000,
        retry: (failureCount, error) => {
          if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
            return false;
          }
          return failureCount < 3;
        },
        retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
        refetchOnWindowFocus: false,
      },
      mutations: {
        onError: (error) => onError?.(error),
      },
    },
  });
}

function QueryProvider({ children }: { children: ReactNode }) {
  const { error: showError } = useToast();

  const handleError = useCallback(
    (err: Error) => {
      if (err instanceof ApiError) {
        if (err.status === 429) {
          showError("Too many requests. Please slow down.");
        } else if (err.status >= 500) {
          showError("Server error. Please try again later.");
        } else {
          showError(err.message);
        }
      } else {
        showError("An unexpected error occurred.");
      }
    },
    [showError],
  );

  const [queryClient] = useState(() => makeQueryClient(handleError));

  // Persist cache to localStorage after mount
  useEffect(() => {
    const MAX_CACHE_SIZE = 3 * 1024 * 1024; // 3MB — stay well under the 5MB browser limit

    const persister = createAsyncStoragePersister({
      storage: window.localStorage,
      key: "spacex-query-cache",
      serialize: (data) => {
        const json = JSON.stringify(data);
        if (json.length > MAX_CACHE_SIZE) {
          // Drop persisted cache if it exceeds the limit
          window.localStorage.removeItem("spacex-query-cache");
          return "";
        }
        return json;
      },
    });
    const [unsubscribe] = persistQueryClient({
      queryClient,
      persister,
      maxAge: 24 * 60 * 60 * 1000,
    });
    return unsubscribe;
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <QueryProvider>{children}</QueryProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
