"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "scale" | "fade";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kept for API compatibility; every reveal is a short 12px rise + fade. */
  direction?: Direction;
  /** Seconds. Capped so a stagger never feels slow. */
  delay?: number;
  once?: boolean;
}

/**
 * Lightweight reveal: content is visible without JS, and only hides while the
 * page script is running. 300ms enter curve, transform + opacity only.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  style,
  ...rest
}: RevealProps) {
  // direction/once are accepted for compatibility and not forwarded to the DOM.
  const { direction, once, ...props } = rest;
  void direction;
  void once;
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-shown", "");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn(className)}
      style={{ transitionDelay: `${Math.min(delay, 0.2)}s`, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
