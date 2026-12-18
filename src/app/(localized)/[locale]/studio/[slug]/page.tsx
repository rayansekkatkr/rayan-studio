import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommercialPageShell } from "@/components/layout/commercial-page-shell";
import { FaqPage } from "@/components/studio/faq-page";
import { MethodPage } from "@/components/studio/method-page";
import { OffersPage } from "@/components/studio/offers-page";
import { RayanPage } from "@/components/studio/rayan-page";
import { StudioPage } from "@/components/studio/studio-page";
import { FAQ_CONTENT } from "@/content/studio";
import { BRAND, getSiteUrl } from "@/lib/brand";
import { SUPPORTED_LOCALES, normalizeLocale, type Locale } from "@/lib/i18n";
import { buildBreadcrumbJsonLd, buildLocalizedMetadata } from "@/lib/seo";
import { resolveStudioSlug, studioPath, type StudioPageKey } from "@/lib/site-routes";

const IMPLEMENTED_KEYS: StudioPageKey[] = ["studio", "rayan", "method", "offers", "faq"];

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    IMPLEMENTED_KEYS.map((key) => ({ locale, slug: studioPath(locale, key).split("/").pop() as string })),
  );
}

const PAGE_META: Record<StudioPageKey, Record<Locale, { title: string; description: string }>> = {
  studio: {
    fr: {
      title: "Rayan Studio, studio indépendant",
      description:
        "Un studio indépendant pour concevoir, construire et faire évoluer des produits digitaux. Moins d'intermédiaires, plus de continuité.",
    },
    en: {
      title: "Rayan Studio, independent studio",
      description:
        "An independent studio to design, build and evolve web applications, SaaS products and websites. Fewer intermediaries, more continuity.",
    },
  },
  rayan: {
    fr: {
      title: "Rayan Sekkat, Software Engineer & Founder",
      description:
        "Rayan Sekkat, ingénieur logiciel full-stack et fondateur de Rayan Studio : applications web, SaaS, sites premium et DevOps, du cadrage à la production.",
    },
    en: {
      title: "Rayan Sekkat, Software Engineer & Founder",
      description:
        "Rayan Sekkat, full-stack software engineer and founder of Rayan Studio: web applications, SaaS, premium websites and DevOps, from framing to production.",
    },
  },
  method: {
    fr: {
      title: "Notre méthode",
      description:
        "Découvrir, concevoir, construire, lancer, améliorer : une méthode en cinq étapes, du cadrage à la production, adaptée à la taille de chaque projet.",
    },
    en: {
      title: "Our method",
      description:
        "Discover, design, build, launch, improve: a five-stage method from framing to production, scaled to the real size of each project.",
    },
  },
  offers: {
    fr: {
      title: "Offres",
      description:
        "Applications, MVP, sites premium et accompagnement continu : des engagements construits autour du périmètre réel de votre projet, sur devis détaillé.",
    },
    en: {
      title: "Offers",
      description:
        "Applications, MVP, premium websites and ongoing partnership: engagements built around the real scope of your project, with a detailed quote.",
    },
  },
  faq: {
    fr: {
      title: "FAQ",
      description:
        "Reprise d'un projet existant, propriété du code, hébergement, devis, travail avec vos équipes, démarrage : les réponses aux questions fréquentes.",
    },
    en: {
      title: "FAQ",
      description:
        "Taking over an existing project, code ownership, hosting, quotes, work with internal teams, getting started: answers to frequent questions.",
    },
  },
};

function buildFaqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_CONTENT[locale].map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const p = await params;
  const locale = normalizeLocale(p.locale) as Locale;
  const key = resolveStudioSlug(locale, p.slug);
  if (!key) return {};
  const meta = PAGE_META[key][locale];
  const otherLocale: Locale = locale === "fr" ? "en" : "fr";

  return buildLocalizedMetadata({
    locale,
    title: meta.title,
    description: meta.description,
    path: studioPath(locale, key),
    alternatePath: studioPath(otherLocale, key),
  });
}

const PAGES: Record<StudioPageKey, (locale: Locale) => React.ReactNode> = {
  studio: (locale) => <StudioPage locale={locale} />,
  rayan: (locale) => <RayanPage locale={locale} />,
  method: (locale) => <MethodPage locale={locale} />,
  offers: (locale) => <OffersPage locale={locale} />,
  faq: (locale) => <FaqPage locale={locale} />,
};

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const p = await params;
  const locale = normalizeLocale(p.locale) as Locale;
  const key = resolveStudioSlug(locale, p.slug);
  if (!key) notFound();
  const siteUrl = getSiteUrl();
  const fr = locale === "fr";

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: fr ? "Accueil" : "Home", path: `${siteUrl}/${locale}` },
    { name: "Studio", path: `${siteUrl}${studioPath(locale, "studio")}` },
    { name: PAGE_META[key][locale].title, path: `${siteUrl}${studioPath(locale, key)}` },
  ]);

  // The founder page backs up the home's Person node: same @ids, so search engines join the two.
  const profile =
    key === "rayan"
      ? {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${siteUrl}${studioPath(locale, "rayan")}#profile`,
          url: `${siteUrl}${studioPath(locale, "rayan")}`,
          inLanguage: fr ? "fr-FR" : "en-US",
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: {
            "@type": "Person",
            "@id": `${siteUrl}/#founder`,
            name: BRAND.founder,
            jobTitle: "Software Engineer & Founder",
            worksFor: { "@id": `${siteUrl}/#studio` },
            homeLocation: { "@type": "City", name: "Seoul" },
            knowsLanguage: ["fr", "en"],
            sameAs: [BRAND.linkedinUrl, BRAND.portfolioUrl],
          },
        }
      : null;

  return (
    <CommercialPageShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {profile ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      ) : null}
      {key === "faq" ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(locale)) }}
        />
      ) : null}
      {PAGES[key](locale)}
    </CommercialPageShell>
  );
}
