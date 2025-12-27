"use client";

import * as React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
} from "./Modal";
import { Button } from "@/components/atoms";
import { X, Copy, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface DepositModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DepositModal = React.memo(({ open, onOpenChange }: DepositModalProps) => {
  const [activeTab, setActiveTab] = React.useState<"convert" | "deposit" | "buy">("deposit");
  const [selectedCurrency, setSelectedCurrency] = React.useState<"solana" | "usdc">("solana");
  const [copied, setCopied] = React.useState(false);

  // Mock deposit address (with spaces for display, but copy without spaces)
  const depositAddressDisplay = "GV7dfCibPTmc8oUWqftXek o3WctoAphiL8PTqYUd6EC W";
  const depositAddress = depositAddressDisplay.replace(/\s/g, "");
  const balance = 0;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(depositAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy address:", err);
    }
  };

  // Generate QR code URL (using a QR code API)
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(depositAddress)}`;

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-2xl">
        <ModalHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/10">
          <ModalTitle className="text-left">Exchange</ModalTitle>
        </ModalHeader>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-white/10">
          {(["convert", "deposit", "buy"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors capitalize",
                activeTab === tab
                  ? "text-white border-b-2 border-blue-500"
                  : "text-gray-400 hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Deposit Content */}
        {activeTab === "deposit" && (
          <div className="space-y-6">
            {/* Currency Selection */}
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  S
                </div>
                <div>
                  <div className="text-white font-semibold">Solana</div>
                  <div className="text-xs text-gray-400">Balance: {balance} SOL</div>
                </div>
              </div>
              {selectedCurrency === "solana" && (
                <div className="h-2 w-2 rounded-full bg-green-500" />
              )}
            </div>

            {/* Instruction */}
            <div className="text-sm text-gray-400">
              Only deposit Solana through the Solana network for this address.
            </div>

            {/* QR Code and Address */}
            <div className="flex flex-col sm:flex-row gap-6">
              {/* QR Code */}
              <div className="flex-shrink-0">
                <div className="relative w-48 h-48 bg-white rounded-lg p-4 flex items-center justify-center">
                  <img
                    src={qrCodeUrl}
                    alt="Deposit QR Code"
                    className="w-full h-full"
                  />
                  {/* Solana logo overlay in center */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      S
                    </div>
                  </div>
                </div>
              </div>

              {/* Deposit Address */}
              <div className="flex-1 space-y-4">
                <div>
                  <div className="text-xs text-gray-400 mb-2">Deposit Address</div>
                  <div className="flex items-center gap-2 p-3 bg-white/5 rounded-lg border border-white/10">
                    <code className="flex-1 text-sm font-mono text-white break-all">
                      {depositAddressDisplay}
                    </code>
                    <button
                      onClick={handleCopyAddress}
                      className="p-2 hover:bg-white/10 rounded transition-colors flex-shrink-0"
                      title="Copy address"
                    >
                      <Copy className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </div>

                {/* Onramper Link */}
                <div className="text-sm text-gray-400">
                  Don't have any Solana?{" "}
                  <a
                    href="#"
                    className="text-blue-400 hover:text-blue-300 underline inline-flex items-center gap-1"
                    onClick={(e) => {
                      e.preventDefault();
                      // Handle Onramper redirect
                    }}
                  >
                    Buy through Onramper
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Copy Address Button */}
            <Button
              variant="default"
              className="w-full"
              onClick={handleCopyAddress}
            >
              {copied ? "Copied!" : "Copy Address"}
            </Button>
          </div>
        )}

        {/* Convert Tab Content */}
        {activeTab === "convert" && (
          <div className="py-8 text-center text-gray-400">
            Convert functionality coming soon...
          </div>
        )}

        {/* Buy Tab Content */}
        {activeTab === "buy" && (
          <div className="py-8 text-center text-gray-400">
            Buy functionality coming soon...
          </div>
        )}
      </ModalContent>
    </Modal>
  );
});
DepositModal.displayName = "DepositModal";

