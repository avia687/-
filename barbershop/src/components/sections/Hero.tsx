import { ArrowLeft } from "lucide-react";
import { FadeField } from "@/components/sections/FadeField";
import { site } from "@/lib/site";

const waText = encodeURIComponent("היי, אשמח לקבוע תור ל");

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-16 pt-[96px] md:pb-24 md:pt-[120px]"
    >
      <div className="container-edge grid items-end gap-10 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div className="relative z-10 flex flex-col">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-foreground">{site.name}</span>
            <span className="h-px w-6 bg-primary" aria-hidden />
            <span>{site.addressShort}</span>
          </p>

          <h1 className="mt-6 font-display text-[3.4rem] leading-[0.92] sm:text-7xl lg:text-[7.2rem]">
            <span className="block">{site.heroTitle[0]}</span>
            <span className="block text-primary">{site.heroTitle[1]}</span>
          </h1>

          <p className="mt-6 max-w-[34rem] text-pretty text-[17px] leading-relaxed text-muted-foreground">
            {site.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#booking"
              className="press inline-flex h-[52px] items-center gap-2 rounded bg-primary px-7 text-base font-medium text-primary-foreground transition-colors hover:bg-[hsl(25_50%_58%)]"
            >
              קביעת תור אונליין
              <ArrowLeft className="size-4" aria-hidden />
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-[52px] items-center rounded border border-foreground/25 px-6 text-base transition-colors hover:border-foreground/60"
            >
              שאלה בוואטסאפ
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 border-t border-border pt-5 text-sm">
            {site.hours.map((h) => (
              <div key={h.day} className="contents">
                <dt className="text-muted-foreground">{h.day}</dt>
                <dd className="tnum text-left" dir="ltr">
                  {h.time}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative ms-9 h-[260px] sm:ms-11 sm:h-[420px] md:h-[560px]">
          <FadeField className="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
