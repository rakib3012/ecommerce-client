"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SafeProductImageProps {
  src: string | null | undefined;
  alt: string;
  fallbackText?: string | null;
  className?: string;
  fallbackClassName?: string;
}

export function SafeProductImage({
  src,
  alt,
  fallbackText,
  className,
  fallbackClassName,
}: SafeProductImageProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
  const trimmedSrc = src?.trim() ?? "";
  const hasLoadableImage =
    trimmedSrc.length > 0 && failedSrc !== trimmedSrc;

  if (!hasLoadableImage) {
    return (
      <span
        className={cn(
          "px-2 text-center text-[10px] font-semibold tracking-wider text-muted-foreground uppercase",
          fallbackClassName
        )}
      >
        {fallbackText || "Atelier"}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={trimmedSrc}
      alt={alt}
      onError={() => setFailedSrc(trimmedSrc)}
      className={cn("size-full object-cover", className)}
    />
  );
}
