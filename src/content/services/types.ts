import type { Locale } from "@/lib/i18n";
import type { ProjectKey } from "@/content/projects/types";
import type { QuoteType, ServiceKey } from "@/lib/site-routes";

export type ServiceRecord = {
  key: ServiceKey;
  slug: Record<Locale, string>;
  eyebrow: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  /** Search-oriented title and meta description (the visible title stays editorial). */
  seo: Record<Locale, { title: string; description: string }>;
  /** Replaces the free-quote button: its label, the note shown next to it and the form it opens. */
  cta?: { quoteType: QuoteType; label: Record<Locale, string>; note: Record<Locale, string> };
  /** Studio projects of the same kind, linked under the use cases. */
  relatedProjects?: ProjectKey[];
  /** What the client gets, shown before the list of what is built. */
  benefits: Record<Locale, Array<{ title: string; body: string }>>;
  problem: Record<Locale, string>;
  /** Exact substring of `problem` shown in the accent colour on the service page. */
  problemHighlight?: Record<Locale, string>;
  /** Title of the use-cases section, when "What we build" does not fit. */
  useCasesTitle?: Record<Locale, string>;
  useCases: Record<Locale, Array<{ title: string; body: string }>>;
  approach: Record<Locale, string[]>;
  engineering: Record<Locale, string[]>;
  technologies: string[];
  faq: Record<Locale, Array<{ question: string; answer: string }>>;
};
