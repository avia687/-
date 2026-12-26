"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { BeforeAfter } from "@/components/shared/BeforeAfter";
import { cn } from "@/lib/utils";
import { gallery, galleryCategories } from "@/data/gallery";
import type { GalleryCategory, GalleryItem } from "@/lib/types";

export function Gallery() {
  const [filter, setFilter] = React.useState<GalleryCategory | "all">("all");
  const [active, setActive] = React.useState<GalleryItem | null>(null);
  const tabsRef = React.useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = React.useState({ x: 0, w: 0 });

  React.useLayoutEffect(() => {
    const measure = () => {
      const root = tabsRef.current;
      const el = root?.querySelector<HTMLElement>(`[data-id="${filter}"]`);
      if (!root || !el) return;
      setIndicator({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [filter]);

  const items = React.useMemo(
    () => (filter === "all" ? gallery : gallery.filter((g) => g.category === filter)),
    [filter],
  );

  // Close lightbox on Escape
  React.useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="gallery" className="py-20 md:py-32">
      <div className="container-edge">
        <SectionHeading
          index="02"
          eyebrow="עבודות"
          title={
            <>
              לפני <span className="text-primary">ואחרי</span>
            </>
          }
          description="מזיזים את הקו על התמונה ורואים את ההבדל."
        />

        {/* Filters: tabs with one moving indicator (transform only) */}
        <Reveal className="mt-10">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="סינון עבודות"
            className="relative flex gap-1 overflow-x-auto border-b border-border"
          >
            {galleryCategories.map((cat) => {
              const isActive = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  data-id={cat.id}
                  aria-selected={isActive}
                  onClick={() => setFilter(cat.id)}
                  className={cn(
                    "press h-12 shrink-0 px-4 text-[15px] transition-colors duration-200",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-[100px] origin-left bg-primary transition-transform duration-300 ease-size"
              style={{
                transform: `translateX(${indicator.x}px) scaleX(${indicator.w / 100})`,
              }}
            />
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.05, 0.7, 0.1, 1] } }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2, ease: [0.3, 0, 0.8, 0.15] } }}
                transition={{ layout: { duration: 0.3, ease: [0.2, 0, 0, 1] } }}
                className="group relative"
              >
                <BeforeAfter
                  before={item.before}
                  after={item.after}
                  alt={item.title}
                  className="aspect-[4/5]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <figcaption className="mt-3 flex items-center justify-between">
                  <span className="font-display text-xl">{item.title}</span>
                  <button
                    type="button"
                    onClick={() => setActive(item)}
                    className="press flex h-11 items-center gap-1.5 px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={`הגדל את ${item.title}`}
                  >
                    <Expand className="size-3.5" />
                    הגדלה
                  </button>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`גלריה: ${active.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3, ease: [0.05, 0.7, 0.1, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="סגור"
                className="press absolute -top-14 start-0 grid size-11 place-items-center text-white"
              >
                <X className="size-5" />
              </button>
              <BeforeAfter
                before={active.before}
                after={active.after}
                alt={active.title}
                className="aspect-[4/5] sm:aspect-square"
                sizes="(max-width: 768px) 100vw, 640px"
              />
              <p className="mt-4 text-center font-display text-2xl">
                {active.title}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
