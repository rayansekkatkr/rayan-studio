import type { ServiceRecord } from "./types";

// SaaS and startups have their own page (src/content/landings.ts, "applications").
// This one is about the tools a company uses internally or opens to its clients.
export const applications: ServiceRecord = {
  key: "applications",
  slug: { fr: "applications-web-saas", en: "web-applications-saas" },
  eyebrow: { fr: "Logiciels sur mesure pour PME", en: "Custom software for SMEs" },
  title: {
    fr: "Un logiciel sur mesure à la place des fichiers Excel et des doubles saisies.",
    en: "Custom software instead of spreadsheets and double entry.",
  },
  description: {
    fr: "Je conçois et développe des applications métier pour les PME : outil de gestion interne, portail client, traitement des factures, tâches administratives. Vous avez un seul interlocuteur, du cadrage à la mise en production.",
    en: "I design and build business applications for small and mid-sized companies: internal tools, client portals, invoice processing, admin tasks. You have one point of contact, from scoping to production.",
  },
  seo: {
    fr: {
      title: "Logiciel sur mesure et application métier pour PME",
      description:
        "Logiciel sur mesure pour PME : remplacer un fichier Excel, traiter les factures, ouvrir un portail client. Devis gratuit, réponse sous 24 h ouvrées.",
    },
    en: {
      title: "Custom software and business applications for SMEs",
      description:
        "Custom software for small and mid-sized companies: replace a spreadsheet, process invoices, open a client portal. Free quote, reply within 24 business hours.",
    },
  },
  benefits: {
    fr: [
      { title: "Un outil qui suit votre façon de travailler", body: "Vos étapes réelles deviennent l'interface, avec vos mots et vos cas particuliers." },
      { title: "Une information saisie une seule fois", body: "Elle est reprise dans le devis, la commande, la facture et le tableau de bord." },
      { title: "Un projet qui avance par étapes", body: "On commence par la tâche qui vous prend le plus de temps. Le reste s'ajoute ensuite." },
    ],
    en: [
      { title: "A tool that follows how you work", body: "Your real steps become the interface, with your own words and special cases." },
      { title: "Information entered once", body: "It is reused in the quote, the order, the invoice and the dashboard." },
      { title: "A project that moves in steps", body: "We start with the task that takes you the most time. The rest comes after." },
    ],
  },
  problem: {
    fr: "Le fichier Excel existe en quatre versions, les factures sont recopiées à la main et le logiciel du marché ne couvre que la moitié du besoin.",
    en: "The spreadsheet exists in four versions, invoices are retyped by hand and the off-the-shelf software covers half of what you need.",
  },
  problemHighlight: {
    fr: "les factures sont recopiées à la main",
    en: "invoices are retyped by hand",
  },
  useCases: {
    fr: [
      { title: "Remplacer un fichier Excel", body: "Une application partagée, avec un accès par personne, un historique et une seule version des données." },
      { title: "Traiter les factures", body: "Lire les factures fournisseurs, contrôler les montants et préparer l'export vers la comptabilité." },
      { title: "Outil de gestion interne", body: "Dossiers, planning, stock ou interventions, organisés selon vos étapes." },
      { title: "Portail client", body: "Vos clients suivent leurs demandes et leurs documents sans avoir à vous appeler." },
      { title: "Tâches administratives", body: "Relances, documents et emails types préparés à partir de vos données, validés par vous." },
      { title: "Tableaux de bord", body: "Les chiffres de l'activité au même endroit, sans les reconstituer chaque semaine." },
      { title: "Relier vos logiciels", body: "Comptabilité, CRM, paiement ou messagerie échangent leurs données par API." },
      { title: "Facturation électronique", body: "Des factures au format Factur-X, produites depuis votre outil ou vos PDF existants." },
    ],
    en: [
      { title: "Replacing a spreadsheet", body: "A shared application, with one login per person, a history and a single version of the data." },
      { title: "Processing invoices", body: "Read supplier invoices, check the amounts and prepare the export to accounting." },
      { title: "Internal management tool", body: "Cases, schedules, stock or field jobs, organised around your own steps." },
      { title: "Client portal", body: "Your clients follow their requests and documents without having to call you." },
      { title: "Admin tasks", body: "Reminders, documents and standard emails prepared from your data, approved by you." },
      { title: "Dashboards", body: "Your business figures in one place, without rebuilding them every week." },
      { title: "Connecting your software", body: "Accounting, CRM, payments or email exchange their data through APIs." },
      { title: "E-invoicing", body: "Invoices in the Factur-X format, produced from your tool or your existing PDFs." },
    ],
  },
  relatedProjects: ["docextract", "pont-facturx"],
  approach: {
    fr: [
      "On part d'une journée type : qui saisit quoi, où l'information se perd, ce qui prend du temps.",
      "Maquette des écrans principaux, que vous validez avec les personnes qui s'en serviront.",
      "Développement par étapes, avec une première version utilisable tôt.",
      "Reprise de vos données, mise en production, puis évolutions selon l'usage.",
    ],
    en: [
      "We start from a typical day: who enters what, where information gets lost, what takes time.",
      "A mockup of the main screens, which you approve with the people who will use them.",
      "Development in steps, with a first usable version early.",
      "Migration of your data, launch, then changes driven by real use.",
    ],
  },
  engineering: {
    fr: [
      "Base de données structurée autour de votre métier et de vos volumes réels.",
      "Import de vos fichiers Excel et des exports de vos logiciels actuels.",
      "Authentification, rôles et permissions gérés côté serveur.",
      "Architecture pensée pour ajouter des fonctions sans réécriture complète.",
    ],
    en: [
      "A database structured around your business and your real volumes.",
      "Import of your spreadsheets and of the exports from your current software.",
      "Authentication, roles and permissions handled server side.",
      "An architecture built to add features without a full rewrite.",
    ],
  },
  technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
  faq: {
    fr: [
      {
        question: "Vaut-il mieux un logiciel du marché ou du sur-mesure ?",
        answer: "Si un outil existant couvre votre besoin, prenez-le : il sera prêt plus vite, et je vous le dirai. Le sur-mesure se justifie quand votre façon de travailler est particulière, ou quand vos outils vous obligent à tout ressaisir.",
      },
      {
        question: "Peut-on reprendre les données de nos fichiers Excel ?",
        answer: "Oui. Les fichiers sont nettoyés puis importés. L'ancien et le nouvel outil peuvent tourner en parallèle le temps de vérifier.",
      },
      {
        question: "Avez-vous déjà construit ce type d'outil ?",
        answer: "Oui, pour les produits du studio. DocExtract lit les factures fournisseurs et prépare leur export comptable. Pont Factur-X convertit des factures PDF au format Factur-X. Les deux sont en ligne.",
      },
      {
        question: "Faut-il un cahier des charges complet pour démarrer ?",
        answer: "Non. Le cadrage fait partie du travail : on part de votre besoin et on définit ensemble le périmètre avant de développer.",
      },
      {
        question: "Qui possède le code et les données ?",
        answer: "Vous. Le code, les accès et les données vous appartiennent, avec une passation propre si vous internalisez plus tard.",
      },
    ],
    en: [
      {
        question: "Off-the-shelf software or custom software?",
        answer: "If an existing tool covers your need, take it: it will be ready sooner, and I will tell you so. Custom software makes sense when the way you work is specific, or when your tools force you to enter everything twice.",
      },
      {
        question: "Can you migrate the data from our spreadsheets?",
        answer: "Yes. The files are cleaned, then imported. The old and the new tool can run side by side while you check.",
      },
      {
        question: "Have you already built this kind of tool?",
        answer: "Yes, for the studio's own products. DocExtract reads supplier invoices and prepares their accounting export. Pont Factur-X converts PDF invoices to the Factur-X format. Both are live.",
      },
      {
        question: "Do I need a complete specification to start?",
        answer: "No. Scoping is part of the work: we start from your need and define the scope together before building.",
      },
      {
        question: "Who owns the code and the data?",
        answer: "You do. The code, access and data belong to you, with a clean handover if you bring it in house later.",
      },
    ],
  },
};
