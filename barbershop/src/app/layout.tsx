import type { Metadata, Viewport } from "next";
import { Heebo, Bellefair } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "700"],
});

// Bellefair: a thin, high-contrast Hebrew display face. Grooming, not "luxury gold".
const display = Bellefair({
  subsets: ["hebrew", "latin"],
  variable: "--font-display",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline} — ${site.slogan}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "מספרה",
    "ברברשופ",
    "תספורת גברים",
    "עיצוב זקן",
    "פייד",
    "תספורת ילדים",
    "barbershop",
    "תל אביב",
    site.name,
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  applicationName: `${site.name} ${site.tagline}`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "lifestyle",
};

export const viewport: Viewport = {
  themeColor: "#10100f",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${site.name} ${site.tagline}`,
  description: site.description,
  url: site.url,
  telephone: site.phoneHref,
  email: site.email,
  image: `${site.url}/og.jpg`,
  priceRange: "₪₪",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressCountry: "IL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "08:00",
      closes: "15:00",
    },
  ],
  // aggregateRating removed: add it back only with the shop's real Google rating.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${sans.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased pb-[76px] md:pb-0">
        <script
          // Lets [data-reveal] hide content only when JS is running.
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <a
          href="#booking"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-primary focus:px-5 focus:py-2 focus:text-primary-foreground"
        >
          דלג/י לקביעת תור
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
