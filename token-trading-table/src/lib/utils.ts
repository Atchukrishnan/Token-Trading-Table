import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge for conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number with commas and optional decimals
 */
export function formatNumber(
  value: number,
  options?: { decimals?: number; prefix?: string; suffix?: string }
): string {
  const { decimals = 2, prefix = "", suffix = "" } = options || {};
  return `${prefix}${value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;
}

/**
 * Format currency value
 */
export function formatCurrency(value: number, currency = "USD"): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(2)}K`;
  }
  return `$${value.toFixed(2)}`;
}

/**
 * Format percentage with sign
 */
export function formatPercentage(value: number, decimals = 0): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Format time ago (e.g., "2m", "1h", "3d")
 */
export function formatTimeAgo(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d`;
  return `${Math.floor(seconds / 2592000)}mo`;
}

/**
 * Truncate address to show first and last characters
 */
export function truncateAddress(address: string, start = 4, end = 4): string {
  if (address.length <= start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

/**
 * Generate a random number between min and max
 */
export function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generate a gradient color based on a string (for consistent avatar colors)
 */
export function getGradientFromString(str: string): string {
  // Generate a hash from the string
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Generate colors based on hash
  const hue1 = Math.abs(hash % 360);
  const hue2 = (hue1 + 60) % 360;
  
  return `from-[hsl(${hue1},70%,50%)] to-[hsl(${hue2},70%,50%)]`;
}

/**
 * Generate avatar URL using DiceBear API
 * Creates unique avatars based on token symbol/name
 */
export function generateAvatarUrl(seed: string, style: string = "avataaars"): string {
  // Use DiceBear API for generating avatars
  // Styles: avataaars, bottts, identicon, initials, pixel-art, etc.
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(seed)}&size=80&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
}

/**
 * Generate a simple placeholder avatar with initials
 */
export function generateInitialsAvatar(initials: string, size: number = 80): string {
  const colors = [
    "3B82F6", "8B5CF6", "EC4899", "F59E0B", "10B981",
    "EF4444", "06B6D4", "F97316", "6366F1", "14B8A6"
  ];
  const hash = initials.split("").reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
  const color = colors[Math.abs(hash) % colors.length];
  
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="#${color}"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.4}" 
            font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="central">
        ${initials.toUpperCase()}
      </text>
    </svg>
  `)}`;
}


