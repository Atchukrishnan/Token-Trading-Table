"use client";

import * as React from "react";
import { Token } from "@/types";
import {
  formatCurrency,
  formatPercentage,
  formatTimeAgo,
  truncateAddress,
  cn,
} from "@/lib/utils";
import { Button } from "@/components/atoms";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/molecules";
import {
  Globe,
  Link as LinkIcon,
  Search,
  Edit,
  Zap,
  Trophy,
  ArrowUp,
  ArrowDown,
  Music,
} from "lucide-react";
import { useAppSelector } from "@/hooks";

interface TokenCardProps {
  token: Token;
  onTokenClick?: (token: Token) => void;
}

const TokenCard = React.memo(({ token, onTokenClick }: TokenCardProps) => {
  const priceUpdates = useAppSelector((state) => state.tokens.priceUpdates);
  const update = priceUpdates[token.id];
  const [priceAnimation, setPriceAnimation] = React.useState<
    "up" | "down" | null
  >(null);
  const [imageError, setImageError] = React.useState(false);

  React.useEffect(() => {
    if (update) {
      // Only animate if change is significant (> 0.1%)
      if (Math.abs(update.change) > 0.1) {
        setPriceAnimation(update.change >= 0 ? "up" : "down");
        const timer = setTimeout(() => setPriceAnimation(null), 400);
        return () => clearTimeout(timer);
      }
    }
  }, [update]);

  // Generate gradient class based on token symbol for consistent colors
  const gradientClass = React.useMemo(() => {
    const hash = token.symbol.split("").reduce((acc, char) => {
      return char.charCodeAt(0) + ((acc << 5) - acc);
    }, 0);
    const hue1 = Math.abs(hash % 360);
    const hue2 = (hue1 + 60) % 360;
    return `bg-gradient-to-br from-[hsl(${hue1},70%,50%)] to-[hsl(${hue2},70%,50%)]`;
  }, [token.symbol]);

  const change1m = token.priceChange.change1m ?? 0;
  const isPositive1m = change1m >= 0;
  const change5m = token.priceChange.change5m ?? 0;
  const isPositive5m = change5m >= 0;
  const change1h = token.priceChange.change1h ?? 0;
  const isPositive1h = change1h >= 0;
  const change24h = token.priceChange.change24h ?? 0;
  const isPositive24h = change24h >= 0;

  const handleCopyAddress = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(token.address);
  };

  return (
    <TooltipProvider>
      <div
        className={cn(
          "group relative rounded-lg border border-white/10 bg-[#111827] p-3 sm:p-4 transition-all duration-200 hover:border-white/20 hover:bg-[#1a1f2e] cursor-pointer",
          priceAnimation === "up" && "price-up",
          priceAnimation === "down" && "price-down"
        )}
        onClick={() => onTokenClick?.(token)}
      >
        {/* Header */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-white/10 flex items-center justify-center overflow-hidden relative">
              {token.imageUrl && !imageError ? (
                <img
                  src={token.imageUrl}
                  alt={token.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className={`absolute inset-0 ${gradientClass} flex items-center justify-center`}>
                  <span className="text-xs font-semibold text-white drop-shadow-sm">
                    {token.symbol.slice(0, 2).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-sm font-semibold text-white truncate">
                  {token.name}
                </h3>
                {token.tags?.includes("lead") && (
                  <span className="text-xs text-gray-400 whitespace-nowrap">
                    lead
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-400">
                  {formatTimeAgo(token.status.timeAgo)}
                </span>
              </div>
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
            {token.social.website && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="p-1 hover:bg-white/5 rounded transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Globe className="h-3.5 w-3.5 text-gray-400" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Website</TooltipContent>
              </Tooltip>
            )}
            {token.social.twitter && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="p-1 hover:bg-white/5 rounded transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Edit className="h-3.5 w-3.5 text-gray-400" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Twitter</TooltipContent>
              </Tooltip>
            )}
            {token.social.telegram && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="p-1 hover:bg-white/5 rounded transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Music className="h-3.5 w-3.5 text-gray-400" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Telegram</TooltipContent>
              </Tooltip>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className="p-1 hover:bg-white/5 rounded transition-colors"
                  onClick={handleCopyAddress}
                >
                  <LinkIcon className="h-3.5 w-3.5 text-gray-400" />
                </button>
              </TooltipTrigger>
              <TooltipContent>Copy Address</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className="p-1 hover:bg-white/5 rounded transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTokenClick?.(token);
                  }}
                >
                  <Search className="h-3.5 w-3.5 text-gray-400" />
                </button>
              </TooltipTrigger>
              <TooltipContent>View Details</TooltipContent>
            </Tooltip>
            {/* Social metrics */}
            {token.social.holders !== undefined && (
              <span className="text-xs text-gray-400 px-1">
                {token.social.holders}
              </span>
            )}
            {token.social.rank !== undefined && token.social.totalRank && (
              <div className="flex items-center gap-0.5">
                <Trophy className="h-3 w-3 text-yellow-400" />
                <span className="text-xs text-gray-400">
                  {token.social.rank}/{token.social.totalRank}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Metrics Row */}
        <div className="mb-3 grid grid-cols-4 gap-1 sm:gap-2 text-xs">
          <div className="min-w-0">
            <div className="text-gray-400 truncate">MC</div>
            <div className="text-white font-medium truncate">
              {formatCurrency(token.metrics.marketCap)}
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-gray-400 truncate">V</div>
            <div className="text-white font-medium truncate">
              {formatCurrency(token.metrics.volume)}
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-gray-400 truncate">F</div>
            <div className="text-white font-medium truncate">
              {token.metrics.fees.toFixed(3)}
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-gray-400 truncate">TX</div>
            <div className="text-white font-medium truncate">
              {token.metrics.transactions}
            </div>
          </div>
        </div>

        {/* Price Changes */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
          {token.priceChange.change1m !== undefined && (
            <span
              className={cn(
                "font-medium flex items-center gap-0.5",
                isPositive1m ? "text-green-400" : "text-red-400"
              )}
            >
              {isPositive1m ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {formatPercentage(change1m)}
            </span>
          )}
          {token.priceChange.change5m !== undefined && (
            <span
              className={cn(
                "font-medium flex items-center gap-0.5",
                isPositive5m ? "text-green-400" : "text-red-400"
              )}
            >
              {isPositive5m ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {formatPercentage(change5m)}
            </span>
          )}
          {token.status.daysSinceLaunch && (
            <span className="text-gray-400">
              DS {token.status.daysSinceLaunch}d
            </span>
          )}
          {token.priceChange.change1h !== undefined && (
            <span
              className={cn(
                "font-medium flex items-center gap-0.5",
                isPositive1h ? "text-green-400" : "text-red-400"
              )}
            >
              {isPositive1h ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {formatPercentage(change1h)}
            </span>
          )}
          {token.priceChange.change24h !== undefined && (
            <span
              className={cn(
                "font-medium flex items-center gap-0.5",
                isPositive24h ? "text-green-400" : "text-red-400"
              )}
            >
              {isPositive24h ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {formatPercentage(change24h)}
            </span>
          )}
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between gap-2">
          <Button
            size="sm"
            variant="default"
            className="flex-1 text-xs h-8 sm:h-9"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <Zap className="h-3 w-3 mr-1" />
            {token.solBalance ?? 0} SOL
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <button
                className="text-xs text-gray-400 hover:text-white transition-colors font-mono"
                onClick={(e) => e.stopPropagation()}
              >
                {truncateAddress(token.address)}
              </button>
            </PopoverTrigger>
            <PopoverContent 
              className="w-64" 
              side="top" 
              align="start"
              sideOffset={8}
              alignOffset={0}
              collisionPadding={8}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Token Address</div>
                  <div className="text-sm font-mono break-all text-white">
                    {token.address}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={handleCopyAddress}
                >
                  Copy Address
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </TooltipProvider>
  );
});
TokenCard.displayName = "TokenCard";

export { TokenCard };

