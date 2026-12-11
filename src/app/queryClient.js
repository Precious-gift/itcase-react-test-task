import { QueryClient } from "@tanstack/react-query";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // The supplied API uses local data and timers, so it also works offline.
        networkMode: "always",
        staleTime: Infinity,
        gcTime: 5 * 60 * 1000,
        retry: false,
      },
    },
  });
}
