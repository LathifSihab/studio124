import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/content/site";
import { home } from "@/content/home";
import "./globals.css";

// Montserrat and Inter are variable fonts: one file covers weights 500–900 / 400–600.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: home.meta.title,
  description: home.meta.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "fr_BE",
    siteName: site.name,
    title: home.meta.title,
    description: home.meta.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#252525",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${instrumentSerif.variable} ${inter.variable}`}>
      {/* Browser extensions add attributes to <body> before hydration (e.g. location="localhost"); ignore those. */}
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-gold px-5 py-3 font-display text-sm font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        {/*
          Skip-link target. It lives in the layout because Next keeps visited pages mounted
          (hidden) after client navigation, so an id inside a page would exist several times.
          Each page renders its own <main> followed by its footer.
        */}
        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>
      </body>
    </html>
  );
}
