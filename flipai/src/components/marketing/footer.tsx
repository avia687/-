import Link from "next/link";
import { Logo } from "@/components/logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-foreground">
      <div className="container flex flex-col justify-between gap-6 py-10 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="text-sm text-muted-foreground">
            תמכרו חכם עם AI · <span className="num">{new Date().getFullYear()}</span>
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted-foreground">
          {[
            ["/pricing", "מחירים"],
            ["/login", "התחברות"],
            ["/signup", "הרשמה"],
            ["/#faq", "שאלות נפוצות"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="flex h-11 items-center hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
