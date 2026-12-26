import { site } from "@/lib/site";

const quickLinks = [
  { href: "#services", label: "מחירון" },
  { href: "#gallery", label: "עבודות" },
  { href: "#team", label: "הספרים" },
  { href: "#booking", label: "קביעת תור" },
  { href: "#contact", label: "הגעה" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-edge grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-5xl leading-none">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.tagline}. {site.address}.
          </p>
        </div>
        <nav aria-label="קישורים בתחתית">
          <ul className="space-y-1">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex h-10 items-center text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-1 text-[15px]">
          <li>
            <a href={`tel:${site.phoneHref}`} className="tnum flex h-10 items-center text-muted-foreground hover:text-foreground" dir="ltr" style={{ justifyContent: "flex-end" }}>
              {site.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="flex h-10 items-center text-muted-foreground hover:text-foreground">
              {site.email}
            </a>
          </li>
          <li className="flex gap-5 pt-2">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex h-10 items-center text-muted-foreground hover:text-foreground">Instagram</a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex h-10 items-center text-muted-foreground hover:text-foreground">Facebook</a>
          </li>
        </ul>
      </div>
      <div className="container-edge border-t border-border py-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.name} ברברשופ. כל הזכויות שמורות.
      </div>
    </footer>
  );
}
