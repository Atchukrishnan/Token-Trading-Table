import { useQuery } from "@tanstack/react-query";
import { Token } from "@/types";

/**
 * React Query hook for fetching tokens from REST API
 * 
 * Fetches tokens from /api/tokens endpoint
 * Handles loading, error states, and caching
 */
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
      // Use absolute URL for production, relative for development
      const baseUrl = typeof window !== "undefined" 
        ? window.location.origin 
        : process.env.NEXT_PUBLIC_BASE_URL || "";
      
      const apiUrl = `${baseUrl}/api/tokens`;
      
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store", // Ensure fresh data
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch tokens: ${response.status} ${response.statusText}`);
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


