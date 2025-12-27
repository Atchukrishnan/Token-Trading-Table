"use client";

import * as React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
} from "./Modal";
import { Button } from "@/components/atoms";
import { X, RefreshCw, Download, Upload, Share2, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { TokenCategory } from "@/types";
import { useAppSelector, useAppDispatch } from "@/hooks";
import { setFilters } from "@/store/tokenSlice";

interface FiltersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: TokenCategory;
}

type FilterTab = "protocols" | "audit" | "metrics" | "socials";

interface Protocol {
  name: string;
  color: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const PROTOCOLS: Protocol[] = [
  { name: "Pump", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  { name: "Mayhem", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
  { name: "Bonk", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  { name: "Bags", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  { name: "Moonshot", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  { name: "Heaven", color: "bg-gray-500/20 text-gray-400 border-gray-500/30" },
  { name: "Daos.fun", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { name: "Candle", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  { name: "Sugar", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
  { name: "Believe", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  { name: "Jupiter Studio", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  { name: "Moonit", color: "bg-green-500/20 text-green-400 border-green-500/30", icon: Rocket },
  { name: "Boop", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { name: "LaunchLab", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  { name: "Dynamic BC", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
  { name: "Raydium", color: "bg-gray-500/10 text-gray-500 border-gray-500/20 opacity-50" },
  { name: "Meteora AMM", color: "bg-gray-500/10 text-gray-500 border-gray-500/20 opacity-50" },
  { name: "Meteora AMM V2", color: "bg-gray-500/10 text-gray-500 border-gray-500/20 opacity-50" },
  { name: "Pump AMM", color: "bg-gray-500/10 text-gray-500 border-gray-500/20 opacity-50" },
  { name: "Orca", color: "bg-gray-500/10 text-gray-500 border-gray-500/20 opacity-50" },
];

export const FiltersModal = React.memo(({ open, onOpenChange, category }: FiltersModalProps) => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.tokens.filters);
  const [activeTab, setActiveTab] = React.useState<TokenCategory>(category);
  const [activeFilterTab, setActiveFilterTab] = React.useState<FilterTab>("protocols");
  const [selectedProtocols, setSelectedProtocols] = React.useState<Set<string>>(new Set());
  const [searchKeywords, setSearchKeywords] = React.useState("");
  const [excludeKeywords, setExcludeKeywords] = React.useState("");

  const handleSelectAll = () => {
    const enabledProtocols = PROTOCOLS.filter((p) => !p.color.includes("opacity-50"));
    if (selectedProtocols.size === enabledProtocols.length) {
      setSelectedProtocols(new Set());
    } else {
      setSelectedProtocols(new Set(enabledProtocols.map((p) => p.name)));
    }
  };

  const handleProtocolToggle = (protocol: string) => {
    const newSet = new Set(selectedProtocols);
    if (newSet.has(protocol)) {
      newSet.delete(protocol);
    } else {
      newSet.add(protocol);
    }
    setSelectedProtocols(newSet);
  };

  const handleApply = () => {
    dispatch(
      setFilters({
        category: activeTab,
        searchQuery: searchKeywords || undefined,
        protocols: Array.from(selectedProtocols),
      })
    );
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <ModalHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/10">
          <ModalTitle className="text-left">Filters</ModalTitle>
        </ModalHeader>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-4 pt-4 border-b border-white/10">
          {(["new-pairs", "final-stretch", "migrated"] as TokenCategory[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-t-md transition-colors capitalize",
                activeTab === tab
                  ? "bg-white/10 text-white border-b-2 border-blue-500"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {tab === "new-pairs" ? "New Pairs" : tab === "final-stretch" ? "Final Stretch" : "Migrated"}
            </button>
          ))}
          <button className="ml-auto p-2 hover:bg-white/5 rounded transition-colors">
            <RefreshCw className="h-4 w-4 text-gray-400" />
          </button>
        </div>

        {/* Search Fields */}
        <div className="space-y-3 mb-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Search Keywords</label>
            <input
              type="text"
              placeholder="keyword1, keyword2..."
              value={searchKeywords}
              onChange={(e) => setSearchKeywords(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Exclude Keywords</label>
            <input
              type="text"
              placeholder="keyword1, keyword2..."
              value={excludeKeywords}
              onChange={(e) => setExcludeKeywords(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Filter Sub-tabs */}
        <div className="flex gap-2 mb-4 border-b border-white/10">
          {(["protocols", "audit", "metrics", "socials"] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilterTab(tab)}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors capitalize",
                activeFilterTab === tab
                  ? "text-white border-b-2 border-blue-500"
                  : "text-gray-400 hover:text-white"
              )}
            >
              {tab === "protocols" ? "$ Protocols" : tab}
            </button>
          ))}
        </div>

        {/* Filter Content */}
        <div className="mb-6">
          {activeFilterTab === "protocols" && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">Select Protocols</span>
                <button
                  onClick={handleSelectAll}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Select All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROTOCOLS.map((protocol) => {
                  const isSelected = selectedProtocols.has(protocol.name);
                  const isDisabled = protocol.color.includes("opacity-50");
                  const Icon = protocol.icon;
                  return (
                    <button
                      key={protocol.name}
                      onClick={() => !isDisabled && handleProtocolToggle(protocol.name)}
                      disabled={isDisabled}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-xs font-medium border transition-colors flex items-center gap-1",
                        isSelected && !isDisabled
                          ? `${protocol.color} border-current`
                          : protocol.color,
                        !isDisabled && "hover:opacity-80 cursor-pointer",
                        isDisabled && "cursor-not-allowed"
                      )}
                    >
                      {Icon && <Icon className="h-3 w-3" />}
                      {protocol.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {activeFilterTab === "audit" && (
            <div className="text-sm text-gray-400">Audit filters coming soon...</div>
          )}
          {activeFilterTab === "metrics" && (
            <div className="text-sm text-gray-400">$ Metrics filters coming soon...</div>
          )}
          {activeFilterTab === "socials" && (
            <div className="text-sm text-gray-400">Socials filters coming soon...</div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Handle import
                console.log("Import filters");
              }}
            >
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Handle export
                console.log("Export filters");
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Handle share
                console.log("Share filters");
              }}
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
          <Button
            variant="default"
            size="sm"
            onClick={handleApply}
            className="px-6"
          >
            Apply All
          </Button>
        </div>
      </ModalContent>
    </Modal>
  );
});
FiltersModal.displayName = "FiltersModal";

