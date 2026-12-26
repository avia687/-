"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "איך FlipAI יודע כמה המוצר שלי שווה?",
    a: "מעלים תמונה, וה-AI מזהה את המוצר, הדגם והמצב, ומעריך שווי שוק על בסיס מודעות דומות וביקוש נוכחי. זו הערכה חכמה — לא נתון מכירה בפועל — ואנחנו תמיד מסמנים אותה כ״שווי משוער ע״י AI״.",
  },
  {
    q: "כמה זמן לוקח לקבל מודעה מוכנה?",
    a: "פחות מדקה. מהעלאת התמונה ועד כותרת, תיאור, תמחור ואסטרטגיית מכירה — הכל אוטומטי ומוכן להעתקה.",
  },
  {
    q: "האם אני חייב לשלם כדי להתחיל?",
    a: "לא. המסלול החינמי כולל 5 ניתוחים בחודש בלי כרטיס אשראי. משדרגים רק כשצריך יותר.",
  },
  {
    q: "לאילו קטגוריות זה מתאים?",
    a: "אלקטרוניקה, רכב, אופנה, ריהוט, אספנות ועוד. ה-AI מתמודד עם מגוון רחב של מוצרי יד-שנייה.",
  },
  {
    q: "מה זה עוזר משא ומתן?",
    a: "מדביקים הודעה שקיבלתם מקונה, ומקבלים שלוש תשובות מוכנות — ידידותית, תקיפה ולסגירה מהירה — כדי לענות מהר ולסגור עסקה.",
  },
];

export function FAQ() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section id="faq" className="container py-16 sm:py-20">
      <div className="grid gap-8 md:grid-cols-[1fr_1.6fr]">
      <div className="border-t border-foreground pt-5">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
          שאלות נפוצות
        </h2>
      </div>
      <div className="border-t border-border">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="overflow-hidden border-b border-border">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="press flex min-h-[56px] w-full items-center justify-between gap-3 py-4 text-start"
              >
                <span className="text-[17px] font-semibold">{item.q}</span>
                <Plus
                  className={cn(
                    "h-5 w-5 shrink-0 text-primary transition-transform duration-200 ease-standard",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
                  >
                    <p className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
