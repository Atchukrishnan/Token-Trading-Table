/**
 * Token category/column type
 */
export type TokenCategory = "new-pairs" | "final-stretch" | "migrated";

/**
 * Token status indicators
 */
export interface TokenStatus {
  bonding?: number; // Bonding percentage
  daysSinceLaunch?: number; // Days since launch
  timeAgo: number; // Seconds ago
}

/**
 * Token metrics
 */
export interface TokenMetrics {
  marketCap: number; // Market cap in USD
  volume: number; // Volume in USD
  fees: number; // Fees in SOL
  transactions: number; // Transaction count
}

/**
 * Token price change data
 */
export interface TokenPriceChange {
  change1m?: number; // 1 minute change
  change5m?: number; // 5 minute change
  change15m?: number; // 15 minute change
  change1h?: number; // 1 hour change
  change24h?: number; // 24 hour change
  change7d?: number; // 7 day change
}

/**
 * Token social/community metrics
 */
export interface TokenSocial {
  holders?: number;
  twitter?: string;
  website?: string;
  telegram?: string;
  discord?: string;
  rank?: number; // Trophy rank (e.g., "11/1465")
  totalRank?: number;
}

/**
 * Main token data structure
 */
export interface Token {
  id: string;
  name: string;
  symbol: string;
  address: string;
  imageUrl?: string;
  category: TokenCategory;
  description?: string;
  metrics: TokenMetrics;
  priceChange: TokenPriceChange;
  status: TokenStatus;
  social: TokenSocial;
  price: number; // Current price in USD
  solBalance?: number; // SOL balance for user
  tags?: string[]; // Additional tags (e.g., "lead")
}

/**
 * Sort options for tokens
 */
export type SortField =
  | "marketCap"
  | "volume"
  | "price"
  | "change"
  | "transactions"
  | "time";

export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

/**
 * Filter options
 */
export interface TokenFilters {
  category?: TokenCategory;
  minMarketCap?: number;
  maxMarketCap?: number;
  searchQuery?: string;
  excludeKeywords?: string;
  protocols?: string[];
  auditStatus?: string[];
  metrics?: Record<string, any>;
  socials?: Record<string, any>;
}


