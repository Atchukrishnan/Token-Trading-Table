import { useQuery } from "@tanstack/react-query";
import { Token } from "@/types";

/**
 * React Query hook for fetching tokens from REST API
 * 
 * Fetches tokens from /api/tokens endpoint
 * Handles loading, error states, and caching
 */
export function useTokens() {
  return useQuery<Token[]>({
    queryKey: ["tokens"],
    queryFn: async () => {
      const response = await fetch("/api/tokens");
      
      if (!response.ok) {
        throw new Error(`Failed to fetch tokens: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || "Failed to fetch tokens");
      }

      return result.data as Token[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
    retry: 2,
    retryDelay: 1000,
  });
}


