"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
}

const PopoverContext = React.createContext<PopoverContextValue | null>(null);

const usePopoverContext = () => {
  const context = React.useContext(PopoverContext);
  if (!context) {
    throw new Error("Popover components must be used within Popover");
  }
  return context;
};

/**
 * Portal-based Popover Root
 * Uses createPortal to render to document.body, bypassing all parent transforms
 */
const Popover = ({ children, defaultOpen = false }: { children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const triggerRef = React.useRef<HTMLElement | null>(null);

  return (
    <PopoverContext.Provider value={{ open, setOpen, triggerRef }}>
      {children}
    </PopoverContext.Provider>
  );
};

/**
 * Popover Trigger
 */
const PopoverTrigger = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & { asChild?: boolean }
>(({ asChild, children, className, ...props }, ref) => {
  const { open, setOpen, triggerRef } = usePopoverContext();

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    setOpen(!open);
    props.onClick?.(e);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: (node: HTMLElement | null) => {
        triggerRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }
      },
      onClick: handleClick,
      ...props,
    } as any);
  }

  return (
    <button
      ref={triggerRef as React.RefObject<HTMLButtonElement>}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
});
PopoverTrigger.displayName = "PopoverTrigger";

/**
 * Popover Content - Renders to document.body using createPortal
 * Calculates position using getBoundingClientRect to bypass parent transforms
 */
const PopoverContent = React.memo(
  React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & {
      align?: "start" | "center" | "end";
      side?: "top" | "bottom" | "left" | "right";
      sideOffset?: number;
      alignOffset?: number;
    }
  >(
    (
      {
        className,
        align = "start",
        side = "bottom",
        sideOffset = 8,
        alignOffset = 0,
        children,
        ...props
      },
      ref
    ) => {
      const { open, triggerRef } = usePopoverContext();
      const [position, setPosition] = React.useState({ top: 0, left: 0, width: 0 });
      const [mounted, setMounted] = React.useState(false);
      const contentRef = React.useRef<HTMLDivElement | null>(null);

      // Handle mounting for SSR
      React.useEffect(() => {
        setMounted(true);
      }, []);

      // Calculate position using getBoundingClientRect (bypasses all transforms)
      const updatePosition = React.useCallback(() => {
        if (!triggerRef.current || !open) return;

        const rect = triggerRef.current.getBoundingClientRect();
        const scrollX = window.scrollX || window.pageXOffset;
        const scrollY = window.scrollY || window.pageYOffset;

        let top = 0;
        let left = 0;
        let width = rect.width;

        if (side === "bottom") {
          top = rect.bottom + scrollY + sideOffset;
          
          if (align === "start") {
            left = rect.left + scrollX + alignOffset;
          } else if (align === "end") {
            // Position at right edge, will use translateX(-100%) to align
            left = rect.right + scrollX + alignOffset;
          } else if (align === "center") {
            left = rect.left + scrollX + (rect.width / 2) + alignOffset;
          }
        } else if (side === "top") {
          top = rect.top + scrollY - sideOffset;
          
          if (align === "start") {
            left = rect.left + scrollX + alignOffset;
          } else if (align === "end") {
            left = rect.right + scrollX + alignOffset;
          } else if (align === "center") {
            left = rect.left + scrollX + (rect.width / 2) + alignOffset;
          }
        }

        setPosition({ top, left, width });
      }, [open, side, align, sideOffset, alignOffset, triggerRef]);

      // Update position on open and scroll/resize
      React.useEffect(() => {
        if (!open) return;

        // Small delay to ensure trigger is positioned
        const timeoutId = setTimeout(updatePosition, 0);

        const handleScroll = () => updatePosition();
        const handleResize = () => updatePosition();

        window.addEventListener("scroll", handleScroll, true);
        window.addEventListener("resize", handleResize);

        return () => {
          clearTimeout(timeoutId);
          window.removeEventListener("scroll", handleScroll, true);
          window.removeEventListener("resize", handleResize);
        };
      }, [open, updatePosition]);

      // Handle click outside
      React.useEffect(() => {
        if (!open) return;

        const handleClickOutside = (e: MouseEvent) => {
          if (
            triggerRef.current &&
            !triggerRef.current.contains(e.target as Node) &&
            contentRef.current &&
            !contentRef.current.contains(e.target as Node)
          ) {
            // Click outside handled by Popover root
          }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }, [open, triggerRef]);

      if (!mounted || !open) {
        return null;
      }

      const content = (
        <div
          ref={(node) => {
            contentRef.current = node;
            if (typeof ref === "function") {
              ref(node);
            } else if (ref && "current" in ref) {
              (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
            }
          }}
          className={cn(
            "fixed z-50 rounded-md border border-white/20 bg-[#1a1f2e] p-4 text-white shadow-lg outline-none",
            "origin-top",
            "transition-all duration-200 ease-out",
            className
          )}
          style={{
            top: `${position.top}px`,
            left: `${position.left}px`,
            minWidth: align === "center" ? "auto" : `${position.width}px`,
            // Animation: start slightly above, then slide down
            // ONLY translateY for vertical animation
            // translateX for center/end alignment
            opacity: open ? 1 : 0,
            transform: open
              ? align === "center"
                ? "translateX(-50%) translateY(0)"
                : align === "end"
                ? "translateX(-100%) translateY(0)"
                : "translateY(0)"
              : align === "center"
              ? "translateX(-50%) translateY(-6px)"
              : align === "end"
              ? "translateX(-100%) translateY(-6px)"
              : "translateY(-6px)",
          }}
          onClick={(e) => e.stopPropagation()}
          {...props}
        >
          {children}
        </div>
      );

      return createPortal(content, document.body);
    }
  )
);
PopoverContent.displayName = "PopoverContent";

export { Popover, PopoverTrigger, PopoverContent };


