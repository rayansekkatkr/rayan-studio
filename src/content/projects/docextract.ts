import type { ProjectRecord } from "./types";

export const docextract: ProjectRecord = {
  key: "docextract",
  slug: "docextract",
  title: "DocExtract",
  kind: "product",
  liveUrl: "https://www.getdocextract.com/",
  heroImage: "/realisations/docextract.png",
  tone: "light",
  categories: {
    fr: ["SaaS B2B", "Extraction de documents"],
    en: ["B2B SaaS", "Document extraction"],
  },
  summary: {
    fr: "SaaS B2B d'extraction de données depuis des documents métier.",
    en: "B2B SaaS extracting data from business documents.",
  },
  seoDescription: {
    fr: "DocExtract, SaaS B2B d'extraction de données depuis des documents métier, conçu et développé par le studio avec Next.js, Prisma et Stripe.",
    en: "DocExtract, a B2B SaaS that extracts data from business documents, designed, built and shipped by the studio with Next.js, Prisma and Stripe.",
  },
  role: {
    fr: "Conception, design et développement par le studio",
    en: "Designed, built and shipped by the studio",
  },
  status: {
    fr: "Produit du studio, en production",
    en: "Studio product, live",
  },
  technologies: ["Next.js", "Prisma", "Stripe"],
  challenge: { fr: [], en: [] },
  solution: { fr: [], en: [] },
  capabilities: [],
  productUx: { fr: [], en: [] },
  engineering: { fr: [], en: [] },
  outcome: { fr: [], en: [] },
  gallery: [],
};
