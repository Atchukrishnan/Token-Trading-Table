"use client";

import * as React from "react";
import { Popover, PopoverTrigger, PopoverContent } from "./Popover";
import { Button } from "@/components/atoms";
import { ChevronDown, Sun, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface DisplaySettingsProps {
  children: React.ReactNode;
}

type MetricSize = "small" | "large";
type QuickBuySize = "small" | "large" | "mega" | "ultra";
type TabType = "layout" | "metrics" | "row" | "extras";

export const DisplaySettings = React.memo(({ children }: DisplaySettingsProps) => {
  const [metricSize, setMetricSize] = React.useState<MetricSize>("large");
  const [quickBuySize, setQuickBuySize] = React.useState<QuickBuySize>("small");
  const [greyMode, setGreyMode] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<TabType>("layout");
  const [showSearchBar, setShowSearchBar] = React.useState(true);
  const [noDecimals, setNoDecimals] = React.useState(false);
  const [showHiddenTokens, setShowHiddenTokens] = React.useState(false);
  const [unhideOnMigrated, setUnhideOnMigrated] = React.useState(false);
  const [circleImages, setCircleImages] = React.useState(false);

  return (
    <Popover>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent 
        className="w-80 p-0 overflow-hidden" 
        align="end" 
        side="bottom" 
        sideOffset={8}
        alignOffset={0}
        collisionPadding={16}
      >
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">Display</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Metrics Section */}
          <div className="px-4 py-3 border-b border-white/10">
            <div className="text-xs text-gray-400 mb-2">MC 77K</div>
            <div className="flex gap-2">
              <button
                onClick={() => setMetricSize("small")}
                className={cn(
                  "px-3 py-1.5 text-xs rounded transition-colors",
                  metricSize === "small"
                    ? "bg-white/20 text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                )}
              >
                Small
              </button>
              <button
                onClick={() => setMetricSize("large")}
                className={cn(
                  "px-3 py-1.5 text-xs rounded transition-colors",
                  metricSize === "large"
                    ? "bg-white/20 text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                )}
              >
                Large
              </button>
            </div>
          </div>

          {/* Quick Buy Section */}
          <div className="px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
              <Zap className="h-4 w-4" />
              <span>47</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {(["small", "large", "mega", "ultra"] as QuickBuySize[]).map((size) => (
                <button
                  key={size}
                  onClick={() => setQuickBuySize(size)}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded transition-colors capitalize",
                    quickBuySize === size
                      ? "bg-white/20 text-white"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Grey Toggle */}
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-gray-400" />
              <span className="text-xs text-gray-400">Grey</span>
            </div>
            <button
              onClick={() => setGreyMode(!greyMode)}
              className={cn(
                "relative w-10 h-5 rounded-full transition-colors",
                greyMode ? "bg-blue-600" : "bg-white/10"
              )}
            >
              <div
                className={cn(
                  "absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform",
                  greyMode && "translate-x-5"
                )}
              />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-white/10">
            {(["layout", "metrics", "row", "extras"] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 px-3 py-2 text-xs font-medium transition-colors capitalize",
                  activeTab === tab
                    ? "text-white border-b-2 border-blue-500"
                    : "text-gray-400 hover:text-white"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-4 max-h-96 overflow-y-auto">
            {activeTab === "layout" && (
              <div className="space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showSearchBar}
                    onChange={(e) => setShowSearchBar(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-300">Show Search Bar</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noDecimals}
                    onChange={(e) => setNoDecimals(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-300"># No Decimals</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showHiddenTokens}
                    onChange={(e) => setShowHiddenTokens(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-300">Show Hidden Tokens</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={unhideOnMigrated}
                    onChange={(e) => setUnhideOnMigrated(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-300">Unhide on Migrated</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={circleImages}
                    onChange={(e) => setCircleImages(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-300">Circle Images</span>
                </label>
              </div>
            )}
            {activeTab === "metrics" && (
              <div className="text-xs text-gray-400">Metrics settings coming soon...</div>
            )}
            {activeTab === "row" && (
              <div className="text-xs text-gray-400">Row settings coming soon...</div>
            )}
            {activeTab === "extras" && (
              <div className="text-xs text-gray-400">Extra settings coming soon...</div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
});
DisplaySettings.displayName = "DisplaySettings";

