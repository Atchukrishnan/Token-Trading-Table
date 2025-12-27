"use client";

import * as React from "react";
import { Wallet, Twitter, BarChart3, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWebSocket } from "@/hooks";

interface StatusBarProps {
  totalValue?: number;
  pnl?: number;
  fees?: number;
  volume?: number;
}

const StatusBar = React.memo(
  ({ totalValue = 87500, pnl = 2927, fees = 122.85, volume = 50500 }: StatusBarProps) => {
    const { isConnected } = useWebSocket([]);

    return (
      <div className="sticky bottom-0 z-50 border-t border-white/10 bg-[#0b0f14]">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between gap-4 text-sm">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">PRESET 1</span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
              <div className="flex items-center gap-1">
                <Wallet className="h-4 w-4 text-gray-400" />
                <span className="text-white">1</span>
                <span className="text-gray-400">0</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                <Wallet className="h-4 w-4" />
                <span>Wallet</span>
              </button>
              <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-4 w-4" />
                <span>Twitter</span>
              </button>
              <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                <span>Discover</span>
              </button>
              <button className="flex items-center gap-1.5 text-blue-400 font-medium">
                <span>Pulse</span>
              </button>
              <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                <BarChart3 className="h-4 w-4" />
                <span>PnL</span>
              </button>
            </div>

            {/* Metrics */}
            <div className="hidden md:flex items-center gap-3 lg:gap-6 text-xs overflow-x-auto">
              <div className="whitespace-nowrap">
                <span className="text-gray-400">Total: </span>
                <span className="text-white font-medium">
                  ${totalValue.toLocaleString()}
                </span>
              </div>
              <div className="whitespace-nowrap">
                <span className="text-gray-400">PnL: </span>
                <span className="text-green-400 font-medium">
                  +${pnl.toLocaleString()}
                </span>
              </div>
              <div className="whitespace-nowrap">
                <span className="text-gray-400">Fees: </span>
                <span className="text-white font-medium">${fees}</span>
              </div>
              <div className="whitespace-nowrap hidden lg:block">
                <span className="text-gray-400">Volume: </span>
                <span className="text-white font-medium">
                  ${volume.toLocaleString()}
                </span>
              </div>
              <div className="whitespace-nowrap hidden xl:block">
                <span className="text-gray-400">0.0235</span>
              </div>
              <div className="whitespace-nowrap hidden xl:block">
                <span className="text-gray-400">0.003</span>
              </div>
            </div>

            {/* Connection Status */}
            <div className="hidden sm:flex items-center gap-2">
              <div
                className={cn(
                  "h-2 w-2 rounded-full animate-pulse",
                  isConnected ? "bg-green-500" : "bg-red-500"
                )}
              />
              <span className="text-xs text-gray-400 whitespace-nowrap">
                {isConnected ? "Connection is stable" : "Disconnected"}
              </span>
            </div>

            {/* Global Selector */}
            <div className="hidden lg:flex items-center gap-1">
              <span className="text-gray-400 text-xs">GLOBAL</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-md">
                <Wallet className="h-4 w-4 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-md">
                <Wallet className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
StatusBar.displayName = "StatusBar";

export { StatusBar };

