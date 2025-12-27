import { NextResponse } from "next/server";
import { generateMockTokens } from "@/utils/mockData";
import { Token } from "@/types";

/**
 * REST API Route: GET /api/tokens
 * 
 * Returns a list of all tokens with their current data.
 * This simulates a real API endpoint for fetching token data.
 * 
 * In a production environment, this would:
 * - Connect to a database
 * - Fetch real token data
 * - Apply pagination, filtering, etc.
 * 
 * Route: /api/tokens
 * Method: GET
 */
export async function GET(request: Request) {
  try {
    // Simulate network delay (50-200ms)
    const delay = Math.floor(Math.random() * 150) + 50;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Get query parameters for filtering (if needed)
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    // Generate mock tokens
    let tokens: Token[] = generateMockTokens();

    // Apply filters if provided
    if (category) {
      tokens = tokens.filter((token) => token.category === category);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      tokens = tokens.filter(
        (token) =>
          token.name.toLowerCase().includes(searchLower) ||
          token.symbol.toLowerCase().includes(searchLower) ||
          token.address.toLowerCase().includes(searchLower)
      );
    }

    // Return successful response
    return NextResponse.json(
      {
        success: true,
        data: tokens,
        count: tokens.length,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    // Handle errors
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

