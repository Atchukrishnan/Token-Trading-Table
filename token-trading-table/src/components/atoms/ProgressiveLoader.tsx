"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton, Shimmer } from "./";

interface ProgressiveLoaderProps {
  className?: string;
  count?: number;
  variant?: "skeleton" | "shimmer";
}

/**
 * Progressive loading component that shows skeleton or shimmer effect
 * Used for progressive loading of content
 */
const ProgressiveLoader = React.memo(
  ({ className, count = 1, variant = "skeleton" }: ProgressiveLoaderProps) => {
    const Loader = variant === "shimmer" ? Shimmer : Skeleton;

    return (
      <div className={cn("space-y-3", className)}>
        {Array.from({ length: count }).map((_, i) => (
          <Loader key={i} className="h-48 rounded-lg" />
        ))}
      </div>
    );
  }
);
ProgressiveLoader.displayName = "ProgressiveLoader";

export { ProgressiveLoader };

