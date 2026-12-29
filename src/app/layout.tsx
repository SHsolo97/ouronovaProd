import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/analytics";
import { Footer, Header } from "@/components/chrome";
import { site } from "@/lib/site";
import "./globals.css";

const oswald = localFont({
  src: "../fonts/oswald_n5.woff2",
  weight: "500",
  variable: "--font-oswald",
});

const poppins = localFont({
  src: [
    { path: "../fonts/poppins_n4.woff2", weight: "400" },
    { path: "../fonts/poppins_n7.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
});

const title = "Ouronova ON-MINI-1A | Kitchen Waste to Soil Supplement";
const description =
  "Countertop kitchen waste processor that cuts food waste by 90% and turns it into a soil supplement for your garden. Quiet, odour-filtered, available on Amazon.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Ouronova" },
  description,
  openGraph: {
    title,
    description,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/food-waste-management.jpg", width: 575, height: 556, alt: site.product }],
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${oswald.variable} ${poppins.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
        <Header />
        {children}
        <Footer />
        {site.metaPixelId && <Analytics pixelId={site.metaPixelId} />}
      </body>
    </html>
  );
}
