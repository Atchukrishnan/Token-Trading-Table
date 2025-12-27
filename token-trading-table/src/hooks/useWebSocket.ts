import { useEffect, useState } from "react";
import { Token } from "@/types";
import { wsMock } from "@/utils/websocketMock";
import { useAppDispatch } from "./useAppDispatch";
import { updatePrices } from "@/store/tokenSlice";

/**
 * Custom hook for WebSocket price updates
 * Manages WebSocket connection and real-time price updates
 */
export function useWebSocket(tokens: Token[]) {
  const dispatch = useAppDispatch();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (tokens.length === 0) {
      setIsConnected(false);
      return;
    }

    // Connect WebSocket
    wsMock.connect(tokens);
    setIsConnected(true);

    // Subscribe to price updates
    const unsubscribe = wsMock.onPriceUpdate((updates) => {
      dispatch(updatePrices(updates));
    });

    // Check connection status periodically
    const statusInterval = setInterval(() => {
      setIsConnected(wsMock.getConnectionStatus());
    }, 1000);

    // Cleanup on unmount
    return () => {
      unsubscribe();
      clearInterval(statusInterval);
      wsMock.disconnect();
      setIsConnected(false);
    };
  }, [tokens, dispatch]);

  return {
    isConnected,
  };
}


