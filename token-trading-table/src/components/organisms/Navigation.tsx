"use client";

import * as React from "react";
import { Search, ChevronDown, Star, Bell, Wallet, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/atoms";
import { Popover, PopoverTrigger, PopoverContent, WalletModal, DepositModal } from "@/components/molecules";
import { cn } from "@/lib/utils";

interface NavigationProps {
  activeTab?: string;
}

const Navigation = React.memo(({ activeTab = "Pulse" }: NavigationProps) => {
  const [currency, setCurrency] = React.useState("SOL");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [walletModalOpen, setWalletModalOpen] = React.useState(false);
  const [depositModalOpen, setDepositModalOpen] = React.useState(false);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);
  const navScrollRef = React.useRef<HTMLDivElement>(null);

  const navItems = [
    "Discover",
    "Pulse",
    "Trackers",
    "Perpetuals",
    "Yield",
    "Vision",
  ];

  // Check scroll position
  const checkScroll = React.useCallback(() => {
    if (navScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = navScrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  }, []);

  React.useEffect(() => {
    checkScroll();
    const scrollElement = navScrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      return () => {
        scrollElement.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, [checkScroll]);

  const scrollNav = (direction: "left" | "right") => {
    if (navScrollRef.current) {
      const scrollAmount = 200;
      navScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0f14] transform-none">
      <div className="container mx-auto px-4 transform-none">
        <div className="flex h-16 items-center justify-between gap-4 transform-none">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-white/20 flex items-center justify-center">
              <div className="h-3 w-3 border-l-2 border-t-2 border-white rotate-45" />
            </div>
            <span className="text-lg font-semibold text-white">
              AXIOM Pro
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden lg:flex items-center gap-1 relative">
            {/* Back Arrow - Only visible when can scroll left */}
            {canScrollLeft && (
              <button
                className="p-2 hover:bg-white/5 rounded-md transition-colors text-gray-400 hover:text-white z-10 bg-[#0b0f14]"
                onClick={() => scrollNav("left")}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            {/* Navigation Items Container */}
            <div
              ref={navScrollRef}
              className="flex items-center gap-1 overflow-x-auto scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  className={cn(
                    "px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap flex-shrink-0",
                    activeTab === item
                      ? "bg-blue-600/20 text-blue-400 border border-blue-600/30"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            {/* Forward Arrow - Only visible when can scroll right */}
            {canScrollRight && (
              <button
                className="p-2 hover:bg-white/5 rounded-md transition-colors text-gray-400 hover:text-white z-10 bg-[#0b0f14]"
                onClick={() => scrollNav("right")}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by token or CA..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-8 py-2 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 pointer-events-none">
                /
              </span>
            </div>
          </div>

          {/* Currency Selector */}
          <div className="relative transform-none">
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-1 px-3 py-2 bg-white/5 border border-white/10 rounded-md text-sm text-white hover:bg-white/10 transition-colors">
                  {currency}
                  <ChevronDown className="h-4 w-4" />
                </button>
              </PopoverTrigger>
              <PopoverContent 
                className="w-32" 
                side="bottom" 
                sideOffset={8}
                align="start"
                alignOffset={0}
                collisionPadding={8}
              >
              <div className="space-y-1">
                {["SOL", "ETH", "BTC", "USDC"].map((curr) => (
                  <button
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={cn(
                      "w-full text-left px-2 py-1.5 text-sm rounded hover:bg-white/5",
                      currency === curr && "bg-blue-600/20 text-blue-400"
                    )}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
          </div>

          {/* Actions */}
          <Button 
            variant="default" 
            size="sm" 
            className="hidden sm:flex"
            onClick={() => setDepositModalOpen(true)}
          >
            Deposit
          </Button>

          {/* User Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button className="p-2 hover:bg-white/5 rounded-md transition-colors">
              <Star className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-md transition-colors relative">
              <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
            </button>
            <button 
              onClick={() => setWalletModalOpen(true)}
              className="hidden sm:flex items-center gap-1 px-2 py-1.5 bg-white/5 border border-white/10 rounded-md text-sm hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Wallet className="h-4 w-4 text-gray-400" />
              <span className="text-gray-400">0</span>
            </button>
            <button 
              onClick={() => setWalletModalOpen(true)}
              className="hidden sm:flex items-center gap-1 px-2 py-1.5 bg-white/5 border border-white/10 rounded-md text-sm hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Wallet className="h-4 w-4 text-gray-400" />
              <span className="text-gray-400">0</span>
            </button>
            <div className="hidden lg:flex flex-col items-center">
              <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold text-white">
                38
              </div>
              <span className="text-[10px] text-gray-400 mt-0.5">
                Active wallets
              </span>
            </div>
            <div className="relative transform-none">
              <Popover>
                <PopoverTrigger asChild>
                  <button className="h-8 w-8 rounded-full bg-white/10 hidden sm:block overflow-hidden border-2 border-white/20 hover:border-blue-500 transition-colors">
                    {/* Profile Picture - can be replaced with actual image */}
                    <div className="h-full w-full flex items-center justify-center text-xs font-semibold text-white bg-gradient-to-br from-blue-500 to-purple-600">
                      U
                    </div>
                    {/* Uncomment below to use actual profile image */}
                    {/* <img 
                      src="/profile.jpg" 
                      alt="Profile" 
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    /> */}
                  </button>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-64" 
                  align="end" 
                  side="bottom" 
                  sideOffset={8}
                  alignOffset={0}
                  collisionPadding={8}
                >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                      U
                    </div>
                    <div>
                      <div className="font-semibold text-white">User</div>
                      <div className="text-xs text-gray-400">user@example.com</div>
                    </div>
                  </div>
                  <div className="border-t border-white/10 pt-3 space-y-1">
                    <button className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-white/5 text-gray-300">
                      Settings
                    </button>
                    <button className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-white/5 text-gray-300">
                      Logout
                    </button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          </div>
        </div>
      </div>
      <WalletModal open={walletModalOpen} onOpenChange={setWalletModalOpen} />
      <DepositModal open={depositModalOpen} onOpenChange={setDepositModalOpen} />
    </nav>
  );
});
Navigation.displayName = "Navigation";

export { Navigation };

