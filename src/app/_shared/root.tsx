import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { LeadOriginRecorder } from "@/components/analytics/lead-origin-recorder";
import { AnalyticsLoader } from "@/components/site/AnalyticsLoader";
import { CookieConsent } from "@/components/site/CookieConsent";
import { WebVitalsReporter } from "@/components/site/WebVitalsReporter";
import { BRAND, getSiteUrl } from "@/lib/brand";
import type { Locale } from "@/lib/i18n";
import { getGoogleSiteVerification } from "@/lib/seo-verification";
import { studioPath } from "@/lib/site-routes";

// Direction A (2026-10-31): a heavy grotesque for headings and UI, a serif for key sentences.
const sansFont = Inter_Tight({
  subsets: ["latin"],
  variable: "--rs-font-sans",
  display: "swap",
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--rs-font-serif",
  display: "swap",
});

/** Printed as <link rel="author">: the founder's page. Not "/", which only redirects. */
export function siteAuthors(locale: Locale): Metadata["authors"] {
  return [{ name: BRAND.founder, url: `${getSiteUrl()}${studioPath(locale, "rayan")}` }];
}

export const sharedMetadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BRAND.name} | Studio software, SaaS et expériences web sur mesure`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Studio indépendant qui conçoit et développe applications, plateformes SaaS et sites web premium, avec un interlocuteur unique du cadrage à la mise en production.",
  applicationName: BRAND.name,
  keywords: [
    "studio software",
    "développement application web",
    "développement SaaS",
    "création MVP",
    "API backend",
    "automatisation IA",
    "DevOps cloud",
    "site web premium",
    "refonte site internet",
    "création site vitrine",
    "freelance web",
    "next.js",
  ],
  authors: siteAuthors("fr"),
  creator: BRAND.founder,
  publisher: BRAND.name,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: getGoogleSiteVerification(),
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    title: `${BRAND.name} | Studio software, SaaS et expériences web sur mesure`,
    description:
      "Applications, plateformes SaaS et sites web premium conçus et développés par un studio indépendant, du cadrage à la mise en production.",
    siteName: BRAND.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${BRAND.name} - Studio software et web`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Studio software, SaaS et expériences web sur mesure`,
    description:
      "Applications, plateformes SaaS et sites web premium conçus et développés par un studio indépendant, du cadrage à la mise en production.",
    images: ["/twitter-image"],
  },
};

export const sharedViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Mobile browser bars match the night page headers. Light-topped routes override it.
  themeColor: "#09090c",
};

export function RootBody({ children, locale = "fr" }: { children: React.ReactNode; locale?: "fr" | "en" }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <body className={`${sansFont.variable} ${serifFont.variable} antialiased`}>
      <a href="#main-content" className="skip-link">
        {locale === "en" ? "Skip to main content" : "Aller au contenu principal"}
      </a>
      {/* Early in the DOM so keyboard users reach the consent choice right after the skip link. */}
      {gaId ? <CookieConsent /> : null}
      {gaId ? <AnalyticsLoader gaId={gaId} /> : null}
      {gaId ? <WebVitalsReporter /> : null}
      <LeadOriginRecorder />
      {children}
    </body>
  );
}
