"use client";

import * as React from "react";
import { SmartImage } from "@/components/shared/SmartImage";
import { cn } from "@/lib/utils";

interface BeforeAfterProps {
  before: string;
  after: string;
  alt: string;
  className?: string;
  sizes?: string;
}

/**
 * Accessible before/after comparison slider. Drag the handle (or use the
 * range input with the keyboard) to reveal the transformation.
 */
export function BeforeAfter({
  before,
  after,
  alt,
  className,
  sizes,
}: BeforeAfterProps) {
  const [value, setValue] = React.useState(50);

  // RTL: "before" sits at the start (right), the range grows from the right.
  return (
    <div
      className={cn(
        "group relative select-none overflow-hidden rounded",
        className,
      )}
    >
      <SmartImage
        src={after}
        alt={`${alt}, אחרי`}
        fallbackLabel="אחרי"
        sizes={sizes}
        className="absolute inset-0"
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${100 - value}%)` }}
      >
        <SmartImage
          src={before}
          alt={`${alt}, לפני`}
          fallbackLabel="לפני"
          sizes={sizes}
          className="absolute inset-0 saturate-50"
        />
      </div>

      <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-sm bg-black/65 px-2 py-0.5 text-xs text-white/90">
        לפני
      </span>
      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-sm bg-primary px-2 py-0.5 text-xs text-primary-foreground">
        אחרי
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-primary"
        style={{ right: `${value}%` }}
      >
        <div className="absolute left-1/2 top-1/2 grid h-11 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-sm bg-primary">
          <span className="block h-4 w-px bg-primary-foreground/70" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label={`${alt}: החלקה בין לפני לאחרי`}
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
