"use client";

import * as React from "react";
import { Plus, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "#services", label: "מחירון" },
  { href: "#gallery", label: "עבודות" },
  { href: "#team", label: "הספרים" },
  { href: "#about", label: "המספרה" },
  { href: "#reviews", label: "לקוחות" },
  { href: "#contact", label: "הגעה" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled || open
          ? "border-border bg-background/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="ניווט ראשי"
        className="container-edge flex h-16 items-center justify-between gap-6"
      >
        <a href="#hero" className="flex items-baseline gap-2.5" aria-label={`${site.name}, לראש העמוד`}>
          <span className="font-display text-2xl leading-none">{site.name}</span>
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground" dir="ltr">
            {site.nameEn}
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[15px] text-foreground/70 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneHref}`}
            className="hidden items-center gap-2 px-2 text-sm text-foreground/75 transition-colors hover:text-foreground md:flex"
          >
            <Phone className="size-4" aria-hidden />
            <span className="tnum" dir="ltr">{site.phone}</span>
          </a>
          <a
            href="#booking"
            className="press hidden h-10 items-center rounded bg-primary px-4 text-sm font-medium text-primary-foreground sm:inline-flex"
          >
            קביעת תור
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="press grid size-11 place-items-center lg:hidden"
            aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Plus className="morph size-6" aria-hidden />
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className="menu-panel lg:hidden" data-open={open}>
        <div>
          <ul className="container-edge flex flex-col pb-6 pt-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center border-b border-border font-display text-2xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={`tel:${site.phoneHref}`}
                tabIndex={open ? 0 : -1}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <Phone className="size-4" aria-hidden />
                <span className="tnum" dir="ltr">{site.phone}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
