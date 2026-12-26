import Link from "next/link";
import { cn } from "@/lib/utils";

/** A price tag with a punched hole: the product's one shape. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex h-9 w-9 items-center justify-center", className)}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8">
        <path
          d="M4 9.5 9.5 4H26a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H9.5L4 22.5Z"
          fill="hsl(var(--primary))"
        />
        <circle cx="10" cy="16" r="2.2" fill="hsl(var(--background))" />
        <path
          d="M15 12h8M15 16h6M15 20h8"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  href = "/",
  withText = true,
}: {
  className?: string;
  href?: string;
  withText?: boolean;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      {withText && (
        <span className="text-lg font-bold tracking-tight" dir="ltr">
          Flip<span className="text-primary">AI</span>
        </span>
      )}
    </Link>
  );
}
