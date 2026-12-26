"use client";

import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { useBooking } from "@/components/sections/booking/BookingContext";
import { services } from "@/data/services";
import { formatPrice } from "@/lib/utils";

/** A barbershop price board: name, dotted leader, price. Tap a row to book it. */
export function Services() {
  const { chooseService } = useBooking();

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container-edge">
        <SectionHeading
          index="01"
          eyebrow="מחירון"
          title="מה עושים כאן"
          description="כל שירות כולל התאמה לפנים ולסגנון. לוחצים על שירות וממשיכים ישר לבחירת ספר ושעה."
        />

        <Reveal className="mt-12">
          <ul className="grid gap-x-16 md:grid-cols-2">
            {services.map((service) => (
              <li key={service.id} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => chooseService(service.id)}
                  className="press group flex w-full flex-col gap-2 py-6 text-start"
                >
                  <span className="flex w-full items-baseline gap-3">
                    <span className="font-display text-[1.7rem] leading-tight">
                      {service.name}
                    </span>
                    {service.popular ? (
                      <span className="text-xs text-primary">הכי מוזמן</span>
                    ) : null}
                    <span className="leader" aria-hidden />
                    <span className="tnum font-display text-[1.7rem]">
                      {formatPrice(service.price)}
                    </span>
                  </span>
                  <span className="flex w-full items-start justify-between gap-6">
                    <span className="max-w-md text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </span>
                    <span className="tnum shrink-0 text-sm text-muted-foreground">
                      {service.durationMin} דק׳
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-primary">
                    לקבוע את השירות הזה
                    <ArrowLeft
                      className="size-4 transition-transform duration-200 ease-standard group-hover:-translate-x-1"
                      aria-hidden
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
