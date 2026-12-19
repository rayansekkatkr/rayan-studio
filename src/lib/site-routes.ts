import type { Locale } from "@/lib/i18n";

export type ServiceKey = "applications" | "mvp" | "backends" | "automation" | "ai" | "web" | "devops" | "ai-built-app";
export type StudioPageKey = "studio" | "rayan" | "method" | "offers" | "faq";
export type InsightCategoryKey = "articles" | "guides" | "checklists" | "templates" | "tools";

const SERVICE_SLUGS: Record<ServiceKey, Record<Locale, string>> = {
  applications: { fr: "applications-web-saas", en: "web-applications-saas" },
  mvp: { fr: "mvp-produits-digitaux", en: "mvp-digital-products" },
  backends: { fr: "apis-backends", en: "apis-backends" },
  automation: { fr: "automatisation-ia", en: "automation-ai" },
  ai: { fr: "ia-generative-entreprise", en: "generative-ai-business" },
  web: { fr: "sites-web-refonte", en: "premium-websites-redesign" },
  devops: { fr: "devops-cloud", en: "devops-cloud" },
  "ai-built-app": { fr: "application-creee-avec-ia", en: "ai-built-app-review" },
};

const STUDIO_SLUGS: Record<StudioPageKey, Record<Locale, string>> = {
  studio: { fr: "rayan-studio", en: "rayan-studio" },
  rayan: { fr: "rayan-sekkat", en: "rayan-sekkat" },
  method: { fr: "methode", en: "method" },
  offers: { fr: "offres", en: "offers" },
  faq: { fr: "faq", en: "faq" },
};

const INSIGHT_CATEGORY_SLUGS: Record<InsightCategoryKey, Record<Locale, string>> = {
  articles: { fr: "articles", en: "articles" },
  guides: { fr: "guides", en: "guides" },
  checklists: { fr: "checklists", en: "checklists" },
  templates: { fr: "templates", en: "templates" },
  tools: { fr: "outils", en: "tools" },
};

export function servicesPath(locale: Locale) {
  return `/${locale}/services`;
}

export function servicePath(locale: Locale, key: ServiceKey) {
  return `/${locale}/services/${SERVICE_SLUGS[key][locale]}`;
}

export function resolveServiceSlug(locale: Locale, slug: string): ServiceKey | null {
  const entry = (Object.entries(SERVICE_SLUGS) as Array<[ServiceKey, Record<Locale, string>]>).find(
    ([, slugs]) => slugs[locale] === slug,
  );
  return entry?.[0] ?? null;
}

export function workPath(locale: Locale, slug?: string) {
  return slug ? `/${locale}/work/${slug}` : `/${locale}/work`;
}

export function studioPath(locale: Locale, page: StudioPageKey) {
  return `/${locale}/studio/${STUDIO_SLUGS[page][locale]}`;
}

export function resolveStudioSlug(locale: Locale, slug: string): StudioPageKey | null {
  const entry = (Object.entries(STUDIO_SLUGS) as Array<[StudioPageKey, Record<Locale, string>]>).find(
    ([, slugs]) => slugs[locale] === slug,
  );
  return entry?.[0] ?? null;
}

export function insightPath(locale: Locale, category?: InsightCategoryKey, slug?: string) {
  if (!category) return `/${locale}/insights`;
  const base = `/${locale}/insights/${INSIGHT_CATEGORY_SLUGS[category][locale]}`;
  return slug ? `${base}/${slug}` : base;
}

export function resolveInsightCategorySlug(locale: Locale, slug: string): InsightCategoryKey | null {
  const entry = (
    Object.entries(INSIGHT_CATEGORY_SLUGS) as Array<[InsightCategoryKey, Record<Locale, string>]>
  ).find(([, slugs]) => slugs[locale] === slug);
  return entry?.[0] ?? null;
}

export function contactPath(locale: Locale) {
  return `/${locale}/contact`;
}

export function startProjectPath(locale: Locale) {
  return locale === "fr" ? "/fr/demarrer-un-projet" : "/en/start-a-project";
}

/** Cyber Resilience Act offer: a standalone page, same slug in both locales. */
export function craPath(locale: Locale) {
  return `/${locale}/cyber-resilience-act`;
}

export type LegalDocKey = "legal" | "privacy" | "terms";

// FR legal pages keep their historical root URLs; EN versions live under /en.
const LEGAL_PATHS: Record<LegalDocKey, Record<Locale, string>> = {
  legal: { fr: "/mentions-legales", en: "/en/legal" },
  privacy: { fr: "/politique-confidentialite", en: "/en/privacy" },
  terms: { fr: "/cgv", en: "/en/terms" },
};

export function legalPath(locale: Locale, doc: LegalDocKey) {
  return LEGAL_PATHS[doc][locale];
}

/** Short free-quote form (name, email, project type, message). */
export function quotePath(locale: Locale, type?: QuoteType) {
  const base = locale === "fr" ? "/fr/devis-gratuit" : "/en/free-quote";
  return type ? `${base}?type=${type}` : base;
}

export type QuoteType = "site" | "app" | "takeover" | "other";

/** The two commercial landings: website creation and redesign, applications and SaaS. */
export function websitesLandingPath(locale: Locale) {
  return locale === "fr" ? "/fr/creation-site-internet" : "/en/website-design";
}

export function saasLandingPath(locale: Locale) {
  return locale === "fr" ? "/fr/developpement-application-saas" : "/en/application-saas-development";
}
