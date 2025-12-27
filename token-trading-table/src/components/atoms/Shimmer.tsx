import * as React from "react";
import { cn } from "@/lib/utils";

interface ShimmerProps extends React.HTMLAttributes<HTMLDivElement> {}

const Shimmer = React.memo(
  ({ className, ...props }: ShimmerProps) => {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-md bg-white/10",
          "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent",
          className
        )}
        {...props}
      />
    );
  }
);
Shimmer.displayName = "Shimmer";

export { Shimmer };

