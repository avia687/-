"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

const waText = encodeURIComponent("היי, אשמח לקבוע תור ל");

/**
 * Phones: a sticky bar in the thumb zone (WhatsApp + booking) once the hero
 * is passed. Desktop: one quiet WhatsApp button in the corner.
 */
export function WhatsAppButton() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = `https://wa.me/${site.whatsapp}?text=${waText}`;

  return (
    <>
      <div
        className="action-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur-md md:hidden"
        data-show={visible}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="press flex h-[52px] items-center justify-center gap-2 rounded border border-foreground/25 text-[15px]"
        >
          <MessageCircle className="size-[18px] text-[#25D366]" aria-hidden />
          וואטסאפ
        </a>
        <a
          href="#booking"
          tabIndex={visible ? 0 : -1}
          className="press flex h-[52px] items-center justify-center rounded bg-primary text-[15px] font-medium text-primary-foreground"
        >
          קביעת תור
        </a>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="שליחת הודעה בוואטסאפ"
        className="press fixed bottom-6 end-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-white md:grid"
      >
        <MessageCircle className="size-6" aria-hidden />
      </a>
    </>
  );
}
