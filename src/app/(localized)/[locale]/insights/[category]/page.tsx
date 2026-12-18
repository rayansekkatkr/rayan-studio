import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommercialPageShell } from "@/components/layout/commercial-page-shell";
import { InsightCard } from "@/components/insights/insight-card";
import { ProjectReadinessTool } from "@/components/insights/project-readiness-tool";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getInsightsByCategory } from "@/content/insights";
import { SUPPORTED_LOCALES, normalizeLocale, type Locale } from "@/lib/i18n";
import { buildLocalizedMetadata } from "@/lib/seo";
import { NightBand } from "@/components/ui/night-band";
import { PAGE_HERO_PHOTOS } from "@/content/visuals";
import {
  insightPath,
  resolveInsightCategorySlug,
  type InsightCategoryKey,
} from "@/lib/site-routes";

const CATEGORIES: InsightCategoryKey[] = ["articles", "guides", "checklists", "templates", "tools"];

const CATEGORY_META: Record<InsightCategoryKey, Record<Locale, { title: string; description: string }>> = {
  articles: {
    fr: { title: "Articles", description: "Analyses concrètes sur la conception et la refonte de produits digitaux : faire évoluer un site, repartir sur une base neuve, préserver l'acquis SEO." },
    en: { title: "Articles", description: "Concrete analysis on designing and rebuilding digital products: when to evolve a website, when to start again and how to keep your SEO equity." },
  },
  guides: {
    fr: { title: "Guides pratiques", description: "Des guides concrets pour préparer un projet SaaS, choisir les fonctionnalités d'une V1 et trancher entre no-code, outil existant et sur mesure." },
    en: { title: "Practical guides", description: "Concrete guides to prepare a SaaS project, choose the features of a first version and decide between no-code, an existing tool and custom development." },
  },
  checklists: {
    fr: { title: "Checklists", description: "Des checklists actionnables pour lancer une application, refondre un site ou préparer les déclarations du Cyber Resilience Act sans rien oublier." },
    en: { title: "Checklists", description: "Actionable checklists to launch an application, redesign a website or prepare for Cyber Resilience Act reporting without missing anything." },
  },
  templates: {
    fr: { title: "Modèles", description: "Des trames prêtes à copier pour cadrer vos projets digitaux : problème, utilisateurs, workflow, périmètre, contraintes et critères de réussite." },
    en: { title: "Templates", description: "Ready-to-copy templates to frame your digital projects: problem, users, workflow, scope, constraints and success criteria, section by section." },
  },
  tools: {
    fr: { title: "Outils", description: "Un outil gratuit pour évaluer la préparation de votre projet en cinq questions : utilisateurs, workflow, V1, intégrations et exploitation." },
    en: { title: "Tools", description: "A free tool to assess how prepared your project is in five questions: primary user, main workflow, V1 features, integrations and operations." },
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    CATEGORIES.map((category) => ({
      locale,
      category: insightPath(locale, category).split("/").pop() as string,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const p = await params;
  const locale = normalizeLocale(p.locale) as Locale;
  const category = resolveInsightCategorySlug(locale, p.category);
  if (!category) return {};
  const meta = CATEGORY_META[category][locale];
  const otherLocale: Locale = locale === "fr" ? "en" : "fr";

  return buildLocalizedMetadata({
    locale,
    title: meta.title,
    description: meta.description,
    path: insightPath(locale, category),
    alternatePath: insightPath(otherLocale, category),
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string; category: string }> }) {
  const p = await params;
  const locale = normalizeLocale(p.locale) as Locale;
  const category = resolveInsightCategorySlug(locale, p.category);
  if (!category) notFound();
  const fr = locale === "fr";
  const meta = CATEGORY_META[category][locale];
  const insights = getInsightsByCategory(category, locale);

  return (
    <CommercialPageShell locale={locale}>
      <NightBand image={PAGE_HERO_PHOTOS.insights} className="pt-28 md:pt-36">
        <Container className="page-hero-rule">
          <Eyebrow>{locale === "fr" ? "Ressources" : "Insights"}</Eyebrow>
          <h1 className="mt-5 max-w-5xl text-[2.5rem] font-extrabold leading-[0.98] tracking-[-0.045em] md:text-6xl">
            {meta.title}
          </h1>
          <p className="mt-6 max-w-(--rs-reading) text-lg leading-relaxed text-rs-muted">
            {meta.description}
          </p>
        </Container>
      </NightBand>
      <div className="bg-rs-bg py-(--rs-section-space)">
        <Container>
          {category === "tools" ? (
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                {fr ? "Votre projet est-il prêt ?" : "Is your project ready?"}
              </h2>
              <p className="mt-2 max-w-(--rs-reading) text-base leading-relaxed text-rs-muted">
                {fr
                  ? "Répondez à cinq questions pour situer la préparation de votre projet. Rien n'est enregistré."
                  : "Answer five questions to see how prepared your project is. Nothing is stored."}
              </p>
              <div className="mt-8">
                <ProjectReadinessTool locale={locale} />
              </div>
              <h2 className="mt-16 text-xs font-semibold uppercase tracking-[0.18em] text-rs-muted">
                {fr ? "Guides utiles" : "Useful guides"}
              </h2>
              <div className="mt-5 grid gap-6 md:grid-cols-3">
                {getInsightsByCategory("guides", locale).map((insight) => (
                  <InsightCard key={insight.key} locale={locale} insight={insight} />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {insights.map((insight) => (
                <InsightCard key={insight.key} locale={locale} insight={insight} />
              ))}
            </div>
          )}
        </Container>
      </div>
    </CommercialPageShell>
  );
}
