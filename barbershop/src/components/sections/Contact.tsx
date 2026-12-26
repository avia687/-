import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { site } from "@/lib/site";

const waText = encodeURIComponent("היי, אשמח לקבוע תור ל");
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export function Contact() {
  const rows = [
    { label: "וואטסאפ", value: "הכי מהיר לתור או לשאלה", href: `https://wa.me/${site.whatsapp}?text=${waText}`, external: true },
    { label: "טלפון", value: site.phone, href: `tel:${site.phoneHref}`, ltr: true },
    { label: "כתובת", value: site.address, href: mapsHref, external: true },
  ];

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container-edge">
        <SectionHeading index="07" eyebrow="הגעה" title="נתראה בכיסא" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex flex-col">
            <ul className="border-t border-border">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-border">
                  <a
                    href={r.href}
                    target={r.external ? "_blank" : undefined}
                    rel={r.external ? "noopener noreferrer" : undefined}
                    className="group flex min-h-[72px] items-center gap-4 py-4"
                  >
                    <span className="w-20 shrink-0 text-sm text-muted-foreground">{r.label}</span>
                    <span
                      className={r.ltr ? "tnum flex-1 text-xl" : "flex-1 text-xl"}
                      dir={r.ltr ? "ltr" : undefined}
                      style={r.ltr ? { textAlign: "right" } : undefined}
                    >
                      {r.value}
                    </span>
                    <ArrowLeft
                      className="size-5 text-primary transition-transform duration-200 ease-standard group-hover:-translate-x-1"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-display text-2xl">שעות פתיחה</h3>
            <dl className="mt-3 grid grid-cols-[1fr_auto] gap-y-2 text-[15px]">
              {site.hours.map((h) => (
                <div key={h.day} className="contents">
                  <dt className="text-muted-foreground">{h.day}</dt>
                  <dd className="tnum" dir="ltr">{h.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="relative min-h-[360px] overflow-hidden rounded border border-border">
            <iframe
              title={`מפה: ${site.address}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`}
              className="absolute inset-0 h-full w-full grayscale invert-[0.9] contrast-[0.85]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
