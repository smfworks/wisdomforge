import type { Metadata } from "next";
import { Fraunces, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/google-analytics";
import { SITE_DEFINITION, SITE_ORIGIN, SITE_TITLE } from "@/lib/site";
import { SiteJsonLd } from "@/components/site-json-ld";
import { SiteShell } from "@/components/site-shell";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "500", "600"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  weight: ["400", "500", "600"],
});

const description = SITE_DEFINITION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { absolute: SITE_TITLE },
  description,
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    url: "./",
    siteName: "SMF WisdomForge",
    title: SITE_TITLE,
    description,
    images: ["/images/wisdomforge-hero.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSerif.variable} ${sourceSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#100c09" />
        <GoogleAnalytics />
      </head>
      <body>
        <SiteJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
