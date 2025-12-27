"use client";

import * as React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
} from "./Modal";
import { Button } from "@/components/atoms";
import { ChevronDown, ArrowLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface WalletModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WalletModal = React.memo(({ open, onOpenChange }: WalletModalProps) => {
  const [activeTab, setActiveTab] = React.useState<"solana" | "perps">("solana");
  const solBalance = 0;
  const usdcBalance = 0;
  const totalValue = 0;

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-md">
        <ModalHeader>
          <ModalTitle className="text-left">Total Value</ModalTitle>
          <div className="text-2xl font-bold text-white mt-1">${totalValue.toLocaleString()}</div>
        </ModalHeader>

        {/* Tab Selector */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab("solana")}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
              activeTab === "solana"
                ? "bg-white/10 text-white border border-white/20"
                : "bg-white/5 text-gray-400 hover:bg-white/10 border border-transparent"
            )}
          >
            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
              S
            </div>
            Solana
          </button>
          <button
            onClick={() => setActiveTab("perps")}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
              activeTab === "perps"
                ? "bg-white/10 text-white border border-white/20"
                : "bg-white/5 text-gray-400 hover:bg-white/10 border border-transparent"
            )}
          >
            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-xs font-bold text-white">
              P
            </div>
            Perps
          </button>
        </div>

        {/* Balance Display */}
        <div className="flex items-center justify-between py-4 border-t border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-blue-500 flex items-center justify-center text-base font-bold text-white shadow-lg">
              S
            </div>
            <span className="text-xl font-semibold text-white">{solBalance}</span>
          </div>
          <ArrowLeftRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-base font-bold text-white shadow-lg">
              $
            </div>
            <span className="text-xl font-semibold text-white">{usdcBalance}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <Button
            variant="default"
            className="flex-1"
            onClick={() => {
              // Handle deposit
              console.log("Deposit clicked");
            }}
          >
            Deposit
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              // Handle withdraw
              console.log("Withdraw clicked");
            }}
          >
            Withdraw
          </Button>
        </div>
      </ModalContent>
    </Modal>
  );
});
WalletModal.displayName = "WalletModal";

