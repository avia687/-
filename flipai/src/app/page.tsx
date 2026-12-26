import Link from "next/link";
import {
  Camera,
  TrendingUp,
  MessageSquare,
  FileText,
  ArrowLeft,
} from "lucide-react";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { PricingSection } from "@/components/marketing/pricing-section";
import { FAQ } from "@/components/marketing/faq";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Camera,
    title: "זיהוי מוצר מיידי",
    desc: "ה-AI מזהה מהתמונה מה המוצר, הדגם והמצב, בלי להקליד כלום.",
  },
  {
    icon: TrendingUp,
    title: "תמחור שוק חכם",
    desc: "שווי משוער, טווח מחירים ומחיר מומלץ, לפי ביקוש ומצב אמיתי.",
  },
  {
    icon: FileText,
    title: "מודעה מוכנה",
    desc: "כותרת, תיאור מקצועי ואסטרטגיית מכירה, מוכן להעתקה ולפרסום.",
  },
  {
    icon: MessageSquare,
    title: "עוזר משא ומתן",
    desc: "הדביקו הודעה מקונה וקבלו שלוש תשובות חכמות שסוגרות עסקה.",
  },
];

const steps = [
  { n: "1", title: "מעלים תמונה", desc: "גוררים תמונה אחת או כמה, או מצלמים ישר מהנייד." },
  { n: "2", title: "ה-AI מנתח", desc: "זיהוי, הערכת שווי, ציון עסקה ומודעה, תוך שניות." },
  { n: "3", title: "מוכרים חכם", desc: "מעתיקים את המודעה, מפרסמים, ומקבלים יותר כסף מהר יותר." },
];

export default function LandingPage() {
  return (
    <>
      <MarketingHeader />
      <main>
        {/* Hero: the headline asks the question, the tag answers it */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="container grid items-center gap-12 py-14 md:grid-cols-[1.1fr_1fr] md:py-24">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                בינה מלאכותית למוכרים ביד שנייה
              </p>
              <h1 className="mt-4 text-balance text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                כמה זה שווה?
                <br />
                <span className="text-primary">תדעו לפני שמוכרים.</span>
              </h1>
              <p className="mt-6 max-w-lg text-pretty text-lg text-muted-foreground">
                העלו מוצר. קבלו את המחיר הנכון, מודעה טובה יותר וכל מה שצריך כדי
                למכור מהר יותר, בפחות מדקה.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/signup">
                  <Button size="lg" className="text-base">
                    נתחו מוצר
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#how">
                  <Button size="lg" variant="outline" className="text-base">
                    איך זה עובד
                  </Button>
                </a>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                חינם להתחלה · 5 ניתוחים ראשונים · בלי כרטיס אשראי
              </p>
            </div>

            <AppraisalTag />
          </div>
        </section>

        {/* How it works: one ruled timeline, not three cards */}
        <section id="how" className="container py-16 sm:py-24">
          <div className="max-w-2xl border-t border-foreground pt-5">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              ממוצר למודעה, בפחות מדקה
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">שלושה צעדים. אפס כאב ראש.</p>
          </div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {steps.map((s) => (
              <li key={s.n} className="relative border-t-2 border-primary pt-5">
                <span className="num block text-6xl font-bold leading-none text-foreground/15">
                  {s.n}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Features: a ruled two-column list */}
        <section id="features" className="border-y border-border bg-card">
          <div className="container py-16 sm:py-24">
            <div className="max-w-2xl border-t border-foreground pt-5">
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                כל מה שצריך כדי למכור טוב יותר
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">
                לא עוד ניחושים על מחיר, לא עוד מודעות משעממות.
              </p>
            </div>
            <ul className="mt-12 grid border-t border-border md:grid-cols-2">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <li
                    key={f.title}
                    className="flex gap-4 border-b border-border py-7 md:odd:border-e md:odd:pe-10 md:even:ps-10"
                  >
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <div>
                      <h3 className="text-xl font-semibold">{f.title}</h3>
                      <p className="mt-1.5 text-muted-foreground">{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <PricingSection />

        <FAQ />

        {/* Final CTA: an ink band */}
        <section className="bg-foreground text-background">
          <div className="container flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-5xl">
                דעו כמה המוצר שלכם שווה, לפני שאתם מוכרים
              </h2>
              <p className="mt-3 max-w-lg text-lg opacity-75">
                הצטרפו בחינם והפכו את הפריט הבא שלכם למודעה מקצועית תוך דקה.
              </p>
            </div>
            <Link href="/signup">
              <Button size="lg" className="text-base">
                התחילו עכשיו, חינם
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}

/**
 * The page's one picture: a die-cut price tag showing what an analysis
 * returns. The figures are an example of the output, labelled as such.
 */
function AppraisalTag() {
  const low = 1690;
  const high = 2100;
  const rec = 1900;
  const pos = ((rec - low) / (high - low)) * 100;
  return (
    <figure className="relative mx-auto w-full max-w-md md:me-0">
      <div className="tag bg-ruled px-7 py-7 pe-14 shadow-lift">
        <span className="tag-hole" aria-hidden />
        <figcaption className="flex items-center justify-between text-xs text-muted-foreground">
          <span>דוגמה לתוצאה</span>
          <span className="num">#A-2041</span>
        </figcaption>

        <p className="mt-5 text-sm text-muted-foreground">אייפון 13, 128GB, מצב טוב</p>
        <p className="mt-1 text-sm text-muted-foreground">שווי שוק משוער ע״י AI</p>
        <p className="num mt-1 text-5xl font-bold tracking-tight">₪1,850</p>

        {/* Price range: fast sale -> max, with the recommended price marked */}
        <div className="mt-7">
          <div className="relative h-2 rounded-sm bg-foreground/10">
            <div
              className="absolute inset-y-0 right-0 rounded-sm bg-primary/30"
              style={{ width: `${pos}%` }}
            />
            <span
              className="absolute top-1/2 h-5 w-1 -translate-y-1/2 rounded-sm bg-primary"
              style={{ right: `${pos}%` }}
              aria-hidden
            />
          </div>
          <dl className="mt-3 grid grid-cols-3 text-sm">
            <div className="flex flex-col items-start">
              <dt className="text-muted-foreground">מהיר</dt>
              <dd className="num font-semibold">₪1,690</dd>
            </div>
            <div className="flex flex-col items-center">
              <dt className="text-primary">מומלץ</dt>
              <dd className="num font-bold">₪1,900</dd>
            </div>
            <div className="flex flex-col items-end">
              <dt className="text-muted-foreground">מקסימום</dt>
              <dd className="num font-semibold">₪2,100</dd>
            </div>
          </dl>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-dashed border-border pt-5">
          <span className="text-sm text-muted-foreground">ציון עסקה</span>
          <span className="num text-2xl font-bold text-success">
            8.7<span className="text-sm font-medium text-muted-foreground"> / 10</span>
          </span>
        </div>
      </div>

      <span
        className="sticker absolute -top-4 start-6 rounded-sm px-3 py-1.5 text-sm font-bold"
        aria-hidden
      >
        מחיר מומלץ ₪1,900
      </span>
    </figure>
  );
}
