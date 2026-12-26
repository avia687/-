"use client";

import { Check } from "lucide-react";
import { cn, formatILS } from "@/lib/utils";

export function PricingCard({
  name,
  price,
  period = "לחודש",
  tagline,
  features,
  featured,
  cta,
}: {
  name: string;
  price: number;
  period?: string;
  tagline: string;
  features: string[];
  featured?: boolean;
  cta: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-md border p-6",
        featured
          ? "border-foreground bg-card shadow-lift"
          : "bg-card",
      )}
    >
      {featured && (
        <div className="absolute -top-3 start-6">
          <span className="sticker inline-block rounded-sm px-2.5 py-1 text-xs font-bold">
            הכי פופולרי
          </span>
        </div>
      )}
      <h3 className="font-display text-xl font-bold tracking-tight">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>
      <div className="mt-4 flex items-end gap-1">
        <span className="num text-4xl font-bold tracking-tight">
          {price === 0 ? "חינם" : formatILS(price)}
        </span>
        {price !== 0 && (
          <span className="mb-1 text-sm text-muted-foreground">/{period}</span>
        )}
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm",
                featured ? "bg-primary text-primary-foreground" : "bg-accent text-primary",
              )}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">{cta}</div>
    </div>
  );
}
