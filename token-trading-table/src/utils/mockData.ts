import { Token, TokenCategory } from "@/types";
import { generateAvatarUrl } from "@/lib/utils";

/**
 * Generate mock token data based on the Axiom Trade design
 */
export const generateMockTokens = (): Token[] => {
  const tokens: Token[] = [];

  // New Pairs
  const newPairs: Token[] = [
    {
      id: "goondog",
      name: "Goondog Goondog",
      symbol: "GOONDOG",
      address: "4U5d...pump",
      imageUrl: generateAvatarUrl("goondog", "avataaars"),
      category: "new-pairs",
      metrics: {
        marketCap: 4830,
        volume: 2000,
        fees: 0.135,
        transactions: 11,
      },
      priceChange: {
        change1m: -17,
        change5m: 7,
        change15m: -15,
        change1h: 0,
        change24h: -15,
      },
      status: {
        bonding: 2.27,
        timeAgo: 0,
      },
      social: {
        rank: 11,
        totalRank: 1465,
        holders: 6,
      },
      price: 0.0001,
      solBalance: 0,
    },
    {
      id: "kymc",
      name: "KYMC Token",
      symbol: "KYMC",
      address: "u6mF...pump",
      imageUrl: generateAvatarUrl("kymc", "avataaars"),
      category: "new-pairs",
      metrics: {
        marketCap: 3460,
        volume: 12,
        fees: 0.023,
        transactions: 4,
      },
      priceChange: {
        change1m: 0,
        change5m: 0,
        change1h: 0,
        change24h: 0,
      },
      status: {
        timeAgo: 3,
        daysSinceLaunch: 27,
      },
      social: {
        rank: 0,
        totalRank: 620,
        holders: 1,
      },
      price: 0.00008,
      solBalance: 0,
    },
    {
      id: "xen",
      name: "XEN Xentrius",
      symbol: "XEN",
      address: "bfZi...cyai",
      imageUrl: generateAvatarUrl("xen", "bottts"),
      category: "new-pairs",
      metrics: {
        marketCap: 5230,
        volume: 12,
        fees: 0.041,
        transactions: 2,
      },
      priceChange: {
        change1m: 0,
        change5m: 0,
        change1h: 0,
        change24h: 0,
      },
      status: {
        timeAgo: 10,
        daysSinceLaunch: 3,
      },
      social: {
        rank: 0,
        totalRank: 1,
        holders: 1,
      },
      price: 0.00012,
      solBalance: 0,
    },
    {
      id: "ram",
      name: "RAM This is why RAM is expensive",
      symbol: "RAM",
      address: "RAM...",
      imageUrl: generateAvatarUrl("ram", "pixel-art"),
      category: "new-pairs",
      metrics: {
        marketCap: 4290,
        volume: 2000,
        fees: 0.058,
        transactions: 16,
      },
      priceChange: {
        change1m: -10,
        change5m: 5,
        change1h: -8,
        change24h: -12,
      },
      status: {
        timeAgo: 10,
      },
      social: {
        rank: 0,
        totalRank: 1,
        holders: 5,
      },
      price: 0.00009,
      solBalance: 0,
    },
  ];

  // Final Stretch
  const finalStretch: Token[] = [
    {
      id: "whitewhale",
      name: "WHITEWHALE The White Whale",
      symbol: "WHITEWHALE",
      address: "FpbU...pott",
      imageUrl: generateAvatarUrl("whitewhale", "avataaars"),
      category: "final-stretch",
      metrics: {
        marketCap: 1220000,
        volume: 25000,
        fees: 0.022,
        transactions: 346,
      },
      priceChange: {
        change1m: -20,
        change5m: 0,
        change1h: -20,
        change24h: 0,
      },
      status: {
        timeAgo: 420, // 7 minutes
      },
      social: {
        rank: 0,
        totalRank: 1,
        holders: 105,
      },
      price: 0.012,
      solBalance: 0,
    },
    {
      id: "rock",
      name: "Rock Anthropologie Rock",
      symbol: "ROCK",
      address: "5KQX...pump",
      imageUrl: generateAvatarUrl("rock", "bottts"),
      category: "final-stretch",
      metrics: {
        marketCap: 44500,
        volume: 176000,
        fees: 13.82,
        transactions: 2942,
      },
      priceChange: {
        change1m: -30,
        change5m: 0,
        change1h: 0,
        change24h: 9,
      },
      status: {
        timeAgo: 25200, // 7 hours
        daysSinceLaunch: 30,
      },
      social: {
        rank: 1,
        totalRank: 2,
        holders: 190,
      },
      price: 0.0045,
      solBalance: 0,
    },
    {
      id: "ethics",
      name: "Ethics Ethics",
      symbol: "ETHICS",
      address: "BfeN...pump",
      imageUrl: generateAvatarUrl("ethics", "avataaars"),
      category: "final-stretch",
      metrics: {
        marketCap: 10300,
        volume: 3000,
        fees: 0.063,
        transactions: 232,
      },
      priceChange: {
        change1m: -76,
        change5m: 0,
        change1h: 0,
        change24h: -75,
      },
      status: {
        timeAgo: 86400, // 1 day
        daysSinceLaunch: 150,
      },
      social: {
        rank: 0,
        totalRank: 5,
        holders: 5,
      },
      price: 0.001,
      solBalance: 0,
    },
    {
      id: "pimpin",
      name: "pimpin pimpin",
      symbol: "PIMPIN",
      address: "PIMP...",
      imageUrl: generateAvatarUrl("pimpin", "pixel-art"),
      category: "final-stretch",
      tags: ["lead"],
      metrics: {
        marketCap: 291000,
        volume: 11000,
        fees: 0.035,
        transactions: 86,
      },
      priceChange: {
        change1m: -5,
        change5m: 2,
        change1h: -3,
        change24h: 8,
      },
      status: {
        timeAgo: 60, // 1 minute
      },
      social: {
        rank: 320,
        totalRank: 1000,
        holders: 76,
      },
      price: 0.029,
      solBalance: 0,
    },
  ];

  // Migrated
  const migrated: Token[] = [
    {
      id: "coty",
      name: "COTY Coin Of The Year",
      symbol: "COTY",
      address: "9UVA...tqKD",
      imageUrl: generateAvatarUrl("coty", "avataaars"),
      category: "migrated",
      metrics: {
        marketCap: 49100,
        volume: 12000,
        fees: 0.042,
        transactions: 5,
      },
      priceChange: {
        change1m: -75,
        change5m: -75,
        change1h: -75,
        change24h: 0,
      },
      status: {
        timeAgo: 0,
      },
      social: {
        rank: 2,
        totalRank: 2,
        holders: 3,
      },
      price: 0.0049,
      solBalance: 0,
    },
    {
      id: "business",
      name: "Business Business",
      symbol: "BUSINESS",
      address: "9LRD...skiD",
      imageUrl: generateAvatarUrl("business", "bottts"),
      category: "migrated",
      metrics: {
        marketCap: 48200,
        volume: 12000,
        fees: 0.038,
        transactions: 88,
      },
      priceChange: {
        change1m: -74,
        change5m: -73,
        change1h: -73,
        change24h: 0,
      },
      status: {
        timeAgo: 28,
      },
      social: {
        rank: 2,
        totalRank: 2,
        holders: 48,
      },
      price: 0.0048,
      solBalance: 0,
    },
    {
      id: "pi2026",
      name: "PI2026 Pi OpenMainnet 2026",
      symbol: "PI2026",
      address: "J44v...4kQN",
      imageUrl: generateAvatarUrl("pi2026", "pixel-art"),
      category: "migrated",
      metrics: {
        marketCap: 558000,
        volume: 20000,
        fees: 0.01,
        transactions: 63,
      },
      priceChange: {
        change1m: -96,
        change5m: 0,
        change1h: -96,
        change24h: 0,
      },
      status: {
        timeAgo: 60, // 1 minute
      },
      social: {
        rank: 1,
        totalRank: 1,
        holders: 50,
      },
      price: 0.0558,
      solBalance: 0,
    },
    {
      id: "xless",
      name: "xless Discussion forum",
      symbol: "XLESS",
      address: "XLESS...",
      imageUrl: generateAvatarUrl("xless", "avataaars"),
      category: "migrated",
      metrics: {
        marketCap: 86100,
        volume: 15000,
        fees: 0.014,
        transactions: 178,
      },
      priceChange: {
        change1m: -10,
        change5m: -5,
        change1h: -8,
        change24h: 5,
      },
      status: {
        timeAgo: 180, // 3 minutes
      },
      social: {
        rank: 10,
        totalRank: 10,
        holders: 2,
      },
      price: 0.0086,
      solBalance: 0,
    },
  ];

  return [...newPairs, ...finalStretch, ...migrated];
};


