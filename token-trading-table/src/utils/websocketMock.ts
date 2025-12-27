import { Token } from "@/types";
import { randomBetween, clamp } from "@/lib/utils";

type PriceUpdate = { price: number; change: number };
type PriceUpdateCallback = (updates: Record<string, PriceUpdate>) => void;

/**
 * Mock WebSocket service for real-time price updates
 * Simulates price changes with smooth transitions
 */
export class WebSocketMock {
  private callbacks: Set<PriceUpdateCallback> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private tokens: Map<string, Token> = new Map();
  private isConnected = false;

  /**
   * Connect to the mock WebSocket
   */
  connect(tokens: Token[]): void {
    this.tokens.clear();
    tokens.forEach((token) => {
      // Create a deep copy to avoid mutating the original
      this.tokens.set(token.id, {
        ...token,
        priceChange: { ...token.priceChange },
        metrics: { ...token.metrics },
        status: { ...token.status },
        social: { ...token.social },
      });
    });

    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.isConnected = true;

    // Simulate price updates every 1-3 seconds
    this.intervalId = setInterval(() => {
      this.updatePrices();
    }, randomBetween(1000, 3000));
  }

  /**
   * Disconnect from the mock WebSocket
   */
  disconnect(): void {
    this.isConnected = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Subscribe to price updates
   */
  onPriceUpdate(callback: PriceUpdateCallback): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  /**
   * Update prices for all tokens
   */
  private updatePrices(): void {
    if (!this.isConnected || this.tokens.size === 0) return;

    const updates: Record<string, PriceUpdate> = {};

    this.tokens.forEach((token, id) => {
      // Generate a small random price change (-5% to +5%)
      const changePercent = randomBetween(-5, 5);
      const newPrice = clamp(
        token.price * (1 + changePercent / 100),
        0.00001,
        1000
      );
      const change = ((newPrice - token.price) / token.price) * 100;

      // Create a new token object with updated values (immutable update)
      const updatedToken: Token = {
        ...token,
        price: newPrice,
        priceChange: {
          ...token.priceChange,
          change1m:
            token.priceChange.change1m !== undefined
              ? clamp(
                  (token.priceChange.change1m || 0) + changePercent * 0.1,
                  -100,
                  100
                )
              : token.priceChange.change1m,
        },
      };

      // Update the stored token
      this.tokens.set(id, updatedToken);

      updates[id] = { price: newPrice, change };
    });

    // Notify all callbacks
    this.callbacks.forEach((callback) => {
      callback(updates);
    });
  }

  /**
   * Get connection status
   */
  getConnectionStatus(): boolean {
    return this.isConnected;
  }
}

// Singleton instance
export const wsMock = new WebSocketMock();

