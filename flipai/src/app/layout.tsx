import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Hebrew } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

// One family for UI, prices and headlines: IBM Plex Sans Hebrew reads like a
// well-set price list and keeps figures tabular.
const plex = IBM_Plex_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = process.env.APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FlipAI — תמכרו חכם עם AI",
    template: "%s · FlipAI",
  },
  description:
    "העלו תמונת מוצר וקבלו את המחיר הנכון, מודעה מקצועית וכל מה שצריך כדי למכור מהר יותר וביותר כסף. בינה מלאכותית למוכרים ביד שנייה.",
  keywords: [
    "יד שנייה",
    "מכירה",
    "הערכת שווי",
    "בינה מלאכותית",
    "מודעה",
    "יד2",
    "פייסבוק מרקטפלייס",
  ],
  authors: [{ name: "FlipAI" }],
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: siteUrl,
    siteName: "FlipAI",
    title: "FlipAI — תמכרו חכם עם AI",
    description:
      "העלו מוצר. קבלו מחיר מדויק, מודעה טובה יותר וכל מה שצריך כדי למכור מהר.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlipAI — תמכרו חכם עם AI",
    description:
      "העלו מוצר. קבלו מחיר מדויק, מודעה טובה יותר וכל מה שצריך כדי למכור מהר.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#101114" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="he"
      dir="rtl"
      suppressHydrationWarning
      className={plex.variable}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
