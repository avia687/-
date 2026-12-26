import { Reveal } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  /** Optional index shown before the eyebrow, e.g. "02". */
  index?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "start";
  className?: string;
}

/** Editorial heading: start-aligned, numbered, a hairline above. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4 border-t border-border pt-5",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      {eyebrow ? (
        <span className="eyebrow flex items-center gap-3">
          {index ? (
            <span className="tnum font-display text-base text-primary" dir="ltr">
              {index}
            </span>
          ) : null}
          {eyebrow}
        </span>
      ) : null}
      <h2 className="max-w-3xl font-display text-[2.4rem] leading-[1.02] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-[17px]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
