"use client";

import * as React from "react";
import { Navigation, TokenColumn, StatusBar } from "@/components/organisms";
import { ErrorBoundary, Skeleton, Shimmer } from "@/components/atoms";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  DisplaySettings,
} from "@/components/molecules";
import { useTokens, useWebSocket, useAppSelector, useAppDispatch } from "@/hooks";
import { setTokens, setSelectedToken } from "@/store/tokenSlice";
import { Token } from "@/types";
import { Settings, Grid, Bookmark, Volume2, ChevronDown } from "lucide-react";

export default function Home() {
  const { data: tokens, isLoading, error } = useTokens();
  const dispatch = useAppDispatch();
  const selectedToken = useAppSelector((state) => state.tokens.selectedToken);
  const allTokens = useAppSelector((state) => state.tokens.tokens);

  // Update Redux store when tokens are fetched
  React.useEffect(() => {
    if (tokens) {
      dispatch(setTokens(tokens));
    }
  }, [tokens, dispatch]);

  // Set up WebSocket for real-time updates
  useWebSocket(allTokens.length > 0 ? allTokens : []);

  // Filter tokens by category
  const newPairs = React.useMemo(
    () => allTokens.filter((t) => t.category === "new-pairs"),
    [allTokens]
  );
  const finalStretch = React.useMemo(
    () => allTokens.filter((t) => t.category === "final-stretch"),
    [allTokens]
  );
  const migrated = React.useMemo(
    () => allTokens.filter((t) => t.category === "migrated"),
    [allTokens]
  );

  const handleTokenClick = (token: Token) => {
    dispatch(setSelectedToken(token));
  };

  const handleCloseModal = () => {
    dispatch(setSelectedToken(null));
  };

  if (error) {
    return (
      <div className="min-h-screen bg-[#0b0f14] text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2 text-red-400">
            Error loading tokens
          </h2>
          <p className="text-gray-400">
            {(error as Error).message || "An error occurred"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#0b0f14] text-white flex flex-col">
        <Navigation activeTab="Pulse" />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-6">
            {/* Header */}
            <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                  Pulse
                </h1>
              </div>

              {/* Display Options */}
              <TooltipProvider>
                <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                  <div className="relative transform-none">
                    <DisplaySettings>
                      <button className="px-2 sm:px-3 py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-md text-xs sm:text-sm text-white hover:bg-white/10 transition-colors flex items-center gap-1">
                        Display
                        <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4" />
                      </button>
                    </DisplaySettings>
                  </div>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="p-1.5 sm:p-2 hover:bg-white/5 rounded-md transition-colors">
                        <Bookmark className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Bookmark</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="p-1.5 sm:p-2 hover:bg-white/5 rounded-md transition-colors">
                        <Grid className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Grid View</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="p-1.5 sm:p-2 hover:bg-white/5 rounded-md transition-colors hidden sm:block">
                        <Volume2 className="h-5 w-5 text-gray-400" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Sound</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="p-1.5 sm:p-2 hover:bg-white/5 rounded-md transition-colors hidden sm:block">
                        <Settings className="h-5 w-5 text-gray-400" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Settings</TooltipContent>
                  </Tooltip>
                  <div className="flex items-center gap-1 px-2 py-1.5 bg-white/5 border border-white/10 rounded-md">
                    <span className="text-xs text-gray-400">1</span>
                    <span className="text-xs text-gray-400">0</span>
                  </div>
                </div>
              </TooltipProvider>
            </div>

            {/* Token Columns */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col gap-3">
                    <Skeleton className="h-6 w-32" />
                    {[...Array(4)].map((_, j) => (
                      <Shimmer key={j} className="h-48 rounded-lg" />
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                <TokenColumn
                  title="New Pairs"
                  category="new-pairs"
                  tokens={newPairs}
                  bonding={2.27}
                  isLoading={isLoading}
                  onTokenClick={handleTokenClick}
                />
                <TokenColumn
                  title="Final Stretch"
                  category="final-stretch"
                  tokens={finalStretch}
                  isLoading={isLoading}
                  onTokenClick={handleTokenClick}
                />
                <TokenColumn
                  title="Migrated"
                  category="migrated"
                  tokens={migrated}
                  isLoading={isLoading}
                  onTokenClick={handleTokenClick}
                />
              </div>
            )}
          </div>
        </main>

        <StatusBar />

        {/* Token Detail Modal */}
        {selectedToken && (
          <Modal open={!!selectedToken} onOpenChange={handleCloseModal}>
            <ModalContent>
              <ModalHeader>
                <ModalTitle>{selectedToken.name}</ModalTitle>
              </ModalHeader>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-400 mb-1">Symbol</div>
                  <div className="text-lg font-semibold">
                    {selectedToken.symbol}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Address</div>
                  <div className="text-sm font-mono">{selectedToken.address}</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">
                      Market Cap
                    </div>
                    <div className="text-lg font-semibold">
                      ${selectedToken.metrics.marketCap.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Volume</div>
                    <div className="text-lg font-semibold">
                      ${selectedToken.metrics.volume.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </ModalContent>
          </Modal>
        )}
      </div>
    </ErrorBoundary>
  );
}
