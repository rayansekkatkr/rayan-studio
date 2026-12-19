import type { ProjectRecord } from "./types";

// Every feature below was checked in the published product on 2026-12-19. List only what it does
// today, and no performance figure without the founder's approval.
export const docextract: ProjectRecord = {
  key: "docextract",
  slug: "docextract",
  title: "DocExtract",
  kind: "product",
  liveUrl: "https://www.getdocextract.com/",
  heroImage: "/realisations/docextract-accueil.webp",
  tone: "light",
  categories: {
    fr: ["SaaS B2B", "Extraction de documents"],
    en: ["B2B SaaS", "Document extraction"],
  },
  summary: {
    fr: "SaaS B2B qui lit les factures fournisseurs, contrôle les montants et prépare l'export comptable. Une facture non validée ne part pas.",
    en: "B2B SaaS that reads supplier invoices, checks the amounts and prepares the accounting export. An invoice nobody approved does not leave.",
  },
  seoDescription: {
    fr: "DocExtract, SaaS B2B conçu par le studio : lecture des factures fournisseurs, contrôle des montants et des doublons, validation humaine et export comptable.",
    en: "DocExtract, a B2B SaaS built by the studio: it reads supplier invoices, checks amounts and duplicates, waits for human approval and exports to accounting.",
  },
  role: {
    fr: "Conception, design et développement par le studio",
    en: "Designed, built and shipped by the studio",
  },
  status: {
    fr: "Produit du studio, en production",
    en: "Studio product, live",
  },
  technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Mistral AI", "Stripe"],
  challenge: {
    fr: [
      "Dans un cabinet comptable, des factures fournisseurs sont encore recopiées à la main. Aucune n'a la même mise en page.",
      "Une erreur de TVA ou un doublon se paie plus tard. Le produit devait donc lire des documents qu'il n'a jamais vus, dire quand il n'est pas sûr et laisser la décision à une personne.",
    ],
    en: [
      "In an accounting firm, supplier invoices are still retyped by hand. No two share the same layout.",
      "A VAT error or a duplicate costs money later. So the product had to read documents it has never seen, say when it is unsure and leave the decision to a person.",
    ],
  },
  challengeHighlight: {
    fr: "encore recopiées à la main",
    en: "still retyped by hand",
  },
  solution: {
    fr: [
      "Dépôt des factures une par une, par lot ou par API : PDF natif, scan ou photo.",
      "Lecture du fournisseur, du SIRET, du numéro, des dates, des montants et des lignes, avec un niveau de confiance sur les champs clés.",
      "Contrôles avant validation : total incohérent, doublon probable, TVA inhabituelle pour ce fournisseur.",
      "Validation groupée des factures sans alerte. Les autres attendent la décision d'une personne.",
      "Export des factures validées vers Sage, Cegid, Excel ou CSV, et envoi vers QuickBooks.",
    ],
    en: [
      "Invoices are added one by one, in batches or through the API: native PDF, scan or photo.",
      "It reads the supplier, SIRET number, invoice number, dates, amounts and lines, with a confidence level on the key fields.",
      "Checks before approval: totals that do not add up, likely duplicates, VAT that is unusual for this supplier.",
      "Invoices without an alert are approved in a batch. The others wait for a person to decide.",
      "Approved invoices are exported to Sage, Cegid, Excel or CSV, and sent to QuickBooks.",
    ],
  },
  capabilities: [
    {
      title: { fr: "Aucun modèle par fournisseur", en: "No template per supplier" },
      body: {
        fr: "Le texte est lu, puis structuré par un modèle de langage. Une nouvelle mise en page ne demande pas de réglage.",
        en: "The text is read, then structured by a language model. A new layout needs no setup.",
      },
    },
    {
      title: { fr: "Bons de commande", en: "Purchase orders" },
      body: {
        fr: "Chaque facture est rapprochée des commandes selon le fournisseur, le montant et la date.",
        en: "Each invoice is matched with purchase orders by supplier, amount and date.",
      },
    },
    {
      title: { fr: "Approbation obligatoire", en: "Required approval" },
      body: {
        fr: "Une règle peut l'exiger au-delà d'un montant, pour un nouveau fournisseur ou en cas d'anomalie.",
        en: "A rule can require it above an amount, for a new supplier or when something looks wrong.",
      },
    },
    {
      title: { fr: "Rôles et journal", en: "Roles and log" },
      body: {
        fr: "Les droits dépendent du rôle. Dépôts, validations et exports sont horodatés dans un journal.",
        en: "Permissions depend on the role. Uploads, approvals and exports are time-stamped in a log.",
      },
    },
  ],
  // The summary template shows neither productUx nor gallery.
  productUx: { fr: [], en: [] },
  engineering: {
    fr: [
      { title: "Lecture des documents", body: "Un PDF natif est lu directement. Un scan ou une photo passe d'abord par un OCR." },
      { title: "Extractions reprises", body: "Le traitement tourne en arrière-plan. Une tâche planifiée relance ceux qui ont été interrompus." },
      { title: "API et webhooks signés", body: "Un autre logiciel peut déposer une facture, puis être prévenu quand elle est prête, validée ou exportée." },
      { title: "Abonnements", body: "Les formules sont payées avec Stripe. L'application applique la limite mensuelle de chacune." },
    ],
    en: [
      { title: "Reading documents", body: "A native PDF is read directly. A scan or a photo goes through OCR first." },
      { title: "Interrupted work resumes", body: "Processing runs in the background. A scheduled job restarts whatever was interrupted." },
      { title: "API and signed webhooks", body: "Another application can submit an invoice, then be told when it is ready, approved or exported." },
      { title: "Subscriptions", body: "Plans are paid through Stripe. The application enforces the monthly limit of each one." },
    ],
  },
  outcome: {
    fr: [
      "DocExtract est en ligne et couvre tout le parcours : dépôt, lecture, contrôle, validation, export.",
      "L'automatisation s'arrête à la validation : une facture que personne n'a validée ne peut pas être exportée.",
    ],
    en: [
      "DocExtract is live and covers the whole path: upload, reading, checks, approval, export.",
      "Automation stops at approval: an invoice nobody has approved cannot be exported.",
    ],
  },
  gallery: [],
};
