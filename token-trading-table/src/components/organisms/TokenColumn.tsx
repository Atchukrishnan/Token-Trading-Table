"use client";

import * as React from "react";
import { Token, TokenCategory, SortConfig } from "@/types";
import { TokenCard } from "./TokenCard";
import { Skeleton, Shimmer } from "@/components/atoms";
import { Tooltip, TooltipTrigger, TooltipContent, FiltersModal } from "@/components/molecules";
import { cn, formatPercentage } from "@/lib/utils";
import { ArrowUpDown, Filter, Zap } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/hooks";
import { setSortConfig } from "@/store/tokenSlice";

interface TokenColumnProps {
  title: string;
  category: TokenCategory;
  tokens: Token[];
  bonding?: number;
  isLoading?: boolean;
  onTokenClick?: (token: Token) => void;
}

const TokenColumn = React.memo(
  ({
    title,
    category,
    tokens,
    bonding,
    isLoading,
    onTokenClick,
  }: TokenColumnProps) => {
    const dispatch = useAppDispatch();
    const sortConfig = useAppSelector((state) => state.tokens.sortConfig);
    const [localSort, setLocalSort] = React.useState<SortConfig | null>(null);
    const [filtersOpen, setFiltersOpen] = React.useState(false);
    const [selectedPriority, setSelectedPriority] = React.useState<"P1" | "P2" | "P3" | null>(null);

    const sortedTokens = React.useMemo(() => {
      const config = localSort || sortConfig;
      const sorted = [...tokens].sort((a, b) => {
        let aValue: number;
        let bValue: number;

        switch (config.field) {
          case "marketCap":
            aValue = a.metrics.marketCap;
            bValue = b.metrics.marketCap;
            break;
          case "volume":
            aValue = a.metrics.volume;
            bValue = b.metrics.volume;
            break;
          case "price":
            aValue = a.price;
            bValue = b.price;
            break;
          case "change":
            aValue = a.priceChange.change1m ?? 0;
            bValue = b.priceChange.change1m ?? 0;
            break;
          case "transactions":
            aValue = a.metrics.transactions;
            bValue = b.metrics.transactions;
            break;
          case "time":
          default:
            aValue = a.status.timeAgo;
            bValue = b.status.timeAgo;
            break;
        }

        if (config.direction === "asc") {
          return aValue - bValue;
        }
        return bValue - aValue;
      });

      return sorted;
    }, [tokens, sortConfig, localSort]);

    const handleSort = (field: SortConfig["field"]) => {
      const newDirection =
        localSort?.field === field && localSort.direction === "asc"
          ? "desc"
          : "asc";
      const newSort: SortConfig = { field, direction: newDirection };
      setLocalSort(newSort);
      dispatch(setSortConfig(newSort));
    };

    if (isLoading) {
      return (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-2">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
          {[...Array(4)].map((_, i) => (
            <Shimmer key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-3">
        {/* Column Header */}
        <div className="flex items-center justify-between px-2 py-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Zap className="h-4 w-4 text-blue-400 flex-shrink-0" />
            <h2 className="text-sm font-semibold text-white">{title}</h2>
            {bonding !== undefined && (
              <span className="text-xs text-gray-400 whitespace-nowrap">
                Bonding: {formatPercentage(bonding, 2)}
              </span>
            )}
            {/* Priority indicators - shown in all columns */}
            <span className="text-xs text-gray-500">0</span>
            {(["P1", "P2", "P3"] as const).map((priority) => (
              <button
                key={priority}
                onClick={() => setSelectedPriority(selectedPriority === priority ? null : priority)}
                className={cn(
                  "px-2 py-0.5 text-xs rounded transition-colors",
                  selectedPriority === priority
                    ? "bg-blue-600/20 text-blue-400 border border-blue-600/30"
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                )}
              >
                {priority}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleSort("time")}
                  className={cn(
                    "p-1 hover:bg-white/5 rounded transition-colors",
                    localSort?.field === "time" && "bg-white/10"
                  )}
                >
                  <ArrowUpDown
                    className={cn(
                      "h-3.5 w-3.5",
                      localSort?.field === "time"
                        ? "text-blue-400"
                        : "text-gray-400"
                    )}
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                Sort by {localSort?.field === "time" ? "Time" : "Time"}
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="p-1 hover:bg-white/5 rounded transition-colors"
                >
                  <Filter className="h-3.5 w-3.5 text-gray-400" />
                </button>
              </TooltipTrigger>
              <TooltipContent>Filter tokens</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Filters Modal */}
        <FiltersModal
          open={filtersOpen}
          onOpenChange={setFiltersOpen}
          category={category}
        />

            {/* Token Cards */}
        <div className="flex flex-col gap-3 min-h-0">
          {sortedTokens.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">
              No tokens found
            </div>
          ) : (
            sortedTokens.map((token) => (
              <TokenCard
                key={token.id}
                token={token}
                onTokenClick={onTokenClick}
              />
            ))
          )}
        </div>
      </div>
    );
  }
);
TokenColumn.displayName = "TokenColumn";

export { TokenColumn };

