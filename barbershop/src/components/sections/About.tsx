import { Reveal } from "@/components/effects/Reveal";
import { SmartImage } from "@/components/shared/SmartImage";
import { site } from "@/lib/site";

const features = [
  "צוות ספרים מוסמך ומנוסה",
  "כלים סטריליים ומוצרי פרימיום",
  "אווירה יוקרתית עם קפה ומוזיקה",
  "התאמה אישית לכל לקוח",
];

const pillars = [
  { title: "יוקרה", text: "חוויה ברמת מלון בוטיק" },
  { title: "מקצועיות", text: "מאסטרים בעלי שם" },
  { title: "דייקנות", text: "תמיד בזמן, בלי המתנות" },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container-edge grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <Reveal className="border-t border-border pt-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="tnum font-display text-base text-primary" dir="ltr">06</span>
              הסיפור שלנו
            </p>
            <h2 className="mt-4 font-display text-[2.4rem] leading-[1.02] sm:text-5xl md:text-6xl">
              לא רק תספורת.
              <br />
              <span className="text-primary">חוויה שלמה.</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="max-w-lg text-pretty text-[17px] leading-relaxed text-muted-foreground">
              ב{site.name} אנחנו מאמינים שתספורת היא הרבה מעבר לשגרה. מהרגע שאתה
              נכנס, אתה נכנס לעולם של דיוק, יוקרה ותשומת לב לכל פרט. הברברשופ נולד
              מתוך אהבה לאומנות הספרות הקלאסית, בשילוב הטרנדים המודרניים ביותר.
            </p>
          </Reveal>
          <Reveal>
            <ol className="grid border-t border-border sm:grid-cols-2">
              {features.map((f, i) => (
                <li
                  key={f}
                  className="flex items-baseline gap-4 border-b border-border py-4 text-[15px]"
                >
                  <span className="tnum font-display text-primary" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <dl className="grid grid-cols-3 gap-4 pt-2">
              {pillars.map((p) => (
                <div key={p.title} className="border-s border-border ps-4">
                  <dt className="font-display text-2xl">{p.title}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{p.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Two photos, offset crops. Replace with the shop's own photos. */}
        <div className="grid grid-cols-5 gap-3 self-start">
          <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded">
            <SmartImage
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=75"
              alt="פנים המספרה"
              fallbackLabel={site.nameEn}
              sizes="(max-width: 1024px) 60vw, 30vw"
            />
          </div>
          <div className="relative col-span-2 mt-16 aspect-[3/5] overflow-hidden rounded">
            <SmartImage
              src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=75"
              alt="ספר בעבודה"
              fallbackLabel={site.name}
              sizes="(max-width: 1024px) 40vw, 20vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
