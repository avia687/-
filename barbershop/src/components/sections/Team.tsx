"use client";

import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { SmartImage } from "@/components/shared/SmartImage";
import { useBooking } from "@/components/sections/booking/BookingContext";
import { bookableBarbers } from "@/data/team";

export function Team() {
  const { chooseBarber } = useBooking();

  return (
    <section id="team" className="py-16 md:py-24">
      <div className="container-edge">
        <SectionHeading
          index="03"
          eyebrow="הספרים"
          title="מי מאחורי הכיסא"
          description="לכל ספר יש את מה שהוא הכי טוב בו. אפשר לבחור ספר, או להשאיר לנו את השיבוץ."
        />

        <Reveal className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {bookableBarbers.map((barber, i) => (
            <article
              key={barber.id}
              className={i % 2 === 1 ? "flex flex-col lg:mt-14" : "flex flex-col"}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded bg-card">
                <SmartImage
                  src={barber.image}
                  alt={barber.name}
                  fallbackLabel={barber.name.charAt(0)}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <span className="tnum absolute bottom-0 start-0 bg-background/85 px-2 py-1 text-xs">
                  {barber.experienceYears} שנות ניסיון
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl leading-tight">{barber.name}</h3>
              <p className="text-sm text-primary">{barber.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{barber.bio}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {barber.specialties.join(" · ")}
              </p>
              <button
                type="button"
                onClick={() => chooseBarber(barber.id)}
                className="press group mt-3 flex h-11 items-center gap-1.5 self-start text-sm text-foreground"
              >
                תור אצל {barber.name.split(" ")[0]}
                <ArrowLeft
                  className="size-4 text-primary transition-transform duration-200 ease-standard group-hover:-translate-x-1"
                  aria-hidden
                />
              </button>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
