import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { reviews } from "@/data/reviews";

/**
 * Editorial quotes, no star rows. Note: reviews.ts holds demo text for the
 * template. Replace it with real customers (first name + city) before launch.
 */
export function Reviews() {
  const [lead, ...rest] = reviews;
  return (
    <section id="reviews" className="py-16 md:py-24">
      <div className="container-edge">
        <SectionHeading index="05" eyebrow="לקוחות" title="מה אומרים הלקוחות" />

        {lead ? (
          <Reveal className="mt-12 max-w-4xl">
            <blockquote className="font-display text-[1.9rem] leading-[1.2] sm:text-4xl md:text-5xl">
              <span className="text-primary">״</span>
              {lead.text}
              <span className="text-primary">״</span>
            </blockquote>
            <p className="mt-5 text-sm text-muted-foreground">
              <span className="text-foreground">{lead.name}</span> · {lead.service}
            </p>
          </Reveal>
        ) : null}

        <Reveal className="mt-14 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((review) => (
            <figure key={review.id} className="border-t border-border py-6">
              <blockquote className="text-pretty text-[15px] leading-relaxed text-foreground/85">
                {review.text}
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                <span className="text-foreground">{review.name}</span> · {review.service}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
