import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PricingCard } from "@/components/ui/pricing-card";
import { PLAN_LIST } from "@/lib/billing/plans";

export function PricingSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="pricing" className="container py-16 sm:py-20">
      {!compact && (
        <div className="max-w-2xl border-t border-foreground pt-5">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            מסלול לכל מוכר
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            התחילו בחינם. שדרגו כשתרצו יותר. בלי התחייבות.
          </p>
        </div>
      )}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {PLAN_LIST.map((plan) => (
          <PricingCard
            key={plan.id}
            name={plan.name}
            price={plan.price}
            tagline={plan.tagline}
            features={plan.features}
            featured={plan.featured}
            cta={
              <Link href="/signup" className="block">
                <Button
                  className="w-full"
                  variant={plan.featured ? "primary" : "outline"}
                >
                  {plan.price === 0 ? "התחילו בחינם" : `בחרו ${plan.name}`}
                </Button>
              </Link>
            }
          />
        ))}
      </div>
    </section>
  );
}
