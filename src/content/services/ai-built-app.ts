import type { ServiceRecord } from "./types";

export const aiBuiltApp: ServiceRecord = {
  key: "ai-built-app",
  slug: { fr: "application-creee-avec-ia", en: "ai-built-app-review" },
  eyebrow: { fr: "Reprise d'application créée avec l'IA", en: "AI-built app takeover" },
  title: {
    fr: "Votre application créée avec l'IA est bloquée ? Je prends le relais.",
    en: "Is your AI-built app stuck? I'll take it from here.",
  },
  description: {
    fr: "Je reprends votre projet Lovable, Bolt ou Cursor, corrige les problèmes techniques et vous accompagne jusqu'à sa mise en production.",
    en: "I take over your Lovable, Bolt or Cursor project, fix the technical problems and stay with you until it is live.",
  },
  seo: {
    fr: {
      title: "Développeur Lovable, Bolt et Cursor | Reprise d'application IA",
      description:
        "Votre application Lovable, Bolt ou Cursor est bloquée ? Je la reprends, la corrige et la mets en production. Premier diagnostic gratuit de 15 à 20 minutes.",
    },
    en: {
      title: "Lovable, Bolt and Cursor developer | AI-built app takeover",
      description:
        "Is your Lovable, Bolt or Cursor app stuck? I take it over, fix it and get it into production. The first 15 to 20 minute assessment is free.",
    },
  },
  cta: {
    quoteType: "takeover",
    label: { fr: "Demander un premier diagnostic gratuit", en: "Request a free first assessment" },
    note: {
      fr: "Un échange de 15 à 20 minutes, sans engagement. Réponse sous 24 h ouvrées.",
      en: "A 15 to 20 minute call, no commitment. Reply within 24 business hours.",
    },
  },
  benefits: {
    fr: [
      { title: "Ce qui marche reste", body: "Je pars de votre projet tel qu'il est. Si une partie doit être refaite, je vous montre pourquoi avant d'y toucher." },
      { title: "Tout reste à votre nom", body: "Le code, la base de données, l'hébergement, le paiement et le nom de domaine sont sur vos comptes." },
      { title: "Vous parlez à la personne qui code", body: "Celle qui regarde votre application est aussi celle qui la corrige et la met en ligne." },
    ],
    en: [
      { title: "What works stays", body: "I start from your project as it is. If a part has to be rebuilt, I show you why before touching it." },
      { title: "Everything stays in your name", body: "Code, database, hosting, payments and domain name live in your own accounts." },
      { title: "You talk to the person who codes", body: "Whoever looks at your app is the one who fixes it and puts it online." },
    ],
  },
  problem: {
    fr: "Les premiers écrans sont arrivés en quelques heures. Depuis, chaque correction en casse une autre, les crédits filent et l'application n'est toujours pas prête pour de vrais clients.",
    en: "The first screens took a few hours. Since then, every fix breaks something else, credits keep burning and the app is still not ready for real customers.",
  },
  problemHighlight: {
    fr: "chaque correction en casse une autre",
    en: "every fix breaks something else",
  },
  useCasesTitle: { fr: "Les situations que je reprends", en: "Situations I take over" },
  useCases: {
    fr: [
      { title: "L'IA tourne en rond", body: "Elle annonce que c'est corrigé, le bug revient, et chaque essai consomme des crédits." },
      { title: "En ligne, ça ne marche plus", body: "L'aperçu fonctionne, mais l'application plante une fois publiée sur votre domaine." },
      { title: "Connexion et comptes", body: "Emails de confirmation jamais reçus, mots de passe perdus, droits d'administration ouverts à tous." },
      { title: "Données mal protégées", body: "Un client peut voir les données d'un autre, ou une clé privée est lisible depuis le navigateur." },
      { title: "Paiements incomplets", body: "Le client paie et son accès ne s'ouvre pas, ou il annule et son accès reste ouvert." },
      { title: "Intégrations à terminer", body: "Email, agenda, CRM ou facturation : prévu dans l'écran, pas encore relié à vos vrais comptes." },
      { title: "Sortir de l'outil", body: "Récupérer le code et la base de données, puis les héberger sur des comptes à vous." },
      { title: "Un audit avant d'ouvrir", body: "Rien n'est cassé, mais vous voulez un avis extérieur avant d'accueillir vos premiers clients." },
    ],
    en: [
      { title: "The AI goes in circles", body: "It says the bug is fixed, the bug comes back, and every attempt costs credits." },
      { title: "It breaks once online", body: "The preview works, but the app crashes when published on your own domain." },
      { title: "Sign-in and accounts", body: "Confirmation emails that never arrive, lost passwords, admin rights open to everyone." },
      { title: "Poorly protected data", body: "One customer can see another customer's data, or a private key is readable in the browser." },
      { title: "Half-finished payments", body: "The customer pays and gets no access, or cancels and keeps it." },
      { title: "Integrations to finish", body: "Email, calendar, CRM or invoicing: there on screen, not yet connected to your real accounts." },
      { title: "Leaving the tool", body: "Getting the code and the database out, then hosting them in accounts you own." },
      { title: "An audit before opening", body: "Nothing is broken, but you want an outside opinion before your first customers arrive." },
    ],
  },
  approach: {
    fr: [
      "Premier diagnostic gratuit, 15 à 20 minutes : vous me montrez l'application, je repère les blocages apparents et je vous dis si je peux vous aider.",
      "Analyse approfondie, payante, sur devis : je lis le code, la base de données et les accès. Vous recevez un rapport écrit : ce qu'il faut garder, réparer ou refaire.",
      "Corrections sur devis, dans l'ordre que vous choisissez. Chaque étape est testée avant d'être livrée.",
      "Mise en production sur vos comptes, avec des sauvegardes, des alertes et un retour en arrière possible.",
    ],
    en: [
      "Free first assessment, 15 to 20 minutes: you show me the app, I spot the visible blockers and tell you whether I can help.",
      "In-depth analysis, paid, on a quote: I read the code, the database and the access rules. You get a written report: what to keep, repair or rebuild.",
      "Fixes on a quote, in the order you choose. Each step is tested before delivery.",
      "Launch on your own accounts, with backups, alerts and a way to roll back.",
    ],
  },
  engineering: {
    fr: [
      "L'audit porte sur le code et les règles d'accès à la base de données, pas seulement sur un scan automatique de l'adresse du site.",
      "Chaque point du rapport indique comment il a été constaté, et ce qui n'a pas pu être vérifié.",
      "Les corrections sont livrées par petites étapes réversibles.",
      "Aucun test intrusif sans votre accord écrit.",
    ],
    en: [
      "The audit covers the code and the database access rules, not just an automated scan of the site address.",
      "Each finding states how it was observed, and what could not be checked.",
      "Fixes are shipped in small, reversible steps.",
      "No intrusive testing without your written consent.",
    ],
  },
  technologies: ["React", "Next.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Stripe", "Docker", "GitHub Actions"],
  faq: {
    fr: [
      {
        question: "Qu'est-ce qui est gratuit, qu'est-ce qui est payant ?",
        answer: "Le premier diagnostic est gratuit : 15 à 20 minutes pour voir l'application ensemble et repérer ce qui bloque en apparence. L'analyse approfondie du code, le rapport écrit et les corrections sont payants. Vous recevez un devis avant chaque étape, et rien ne commence sans votre accord.",
      },
      {
        question: "Faut-il tout refaire ?",
        answer: "C'est rarement la bonne première étape. L'analyse sert à garder ce qui fonctionne et à réparer ce qui bloque ou met vos données en danger. Si une partie doit être refaite, je vous explique pourquoi.",
      },
      {
        question: "Comment récupérer le code d'une application Lovable ou Bolt ?",
        answer: "Les deux outils peuvent envoyer le projet vers un dépôt GitHub. C'est de là que je travaille. La base de données, les fichiers et les clés se récupèrent à part : on en fait la liste avant de déplacer quoi que ce soit.",
      },
      {
        question: "Pouvez-vous faire seulement un audit ?",
        answer: "Oui. Vous recevez un rapport écrit pour vous, sans jargon : ce qui se passe, ce que cela change pour vos clients et quoi faire ensuite. Vous pouvez corriger avec votre outil d'IA ou me confier les réparations.",
      },
      {
        question: "Garantissez-vous qu'il ne restera aucune faille ?",
        answer: "Non, personne ne peut le promettre sérieusement. L'analyse couvre les risques les plus courants et liste clairement ce qui n'a pas été vérifié.",
      },
      {
        question: "Puis-je continuer à utiliser mon outil d'IA ensuite ?",
        answer: "Oui. L'objectif est que vous puissiez continuer à avancer seul, avec une base plus sûre et quelques règles simples.",
      },
    ],
    en: [
      {
        question: "What is free and what is paid?",
        answer: "The first assessment is free: 15 to 20 minutes to look at the app together and spot the visible blockers. The in-depth code analysis, the written report and the fixes are paid. You get a quote before each step, and nothing starts without your agreement.",
      },
      {
        question: "Does everything need to be rebuilt?",
        answer: "That is rarely the best first step. The analysis is there to keep what works and repair what blocks you or puts your data at risk. If a part must be rebuilt, I explain why.",
      },
      {
        question: "How do I get the code out of a Lovable or Bolt app?",
        answer: "Both tools can send the project to a GitHub repository, and that is where I work from. The database, files and keys are recovered separately: we list them before moving anything.",
      },
      {
        question: "Can you do an audit only?",
        answer: "Yes. You get a report written for you, without jargon: what happens, what it changes for your customers and what to do next. You can fix it with your AI tool or hand me the repairs.",
      },
      {
        question: "Do you guarantee there will be no flaw left?",
        answer: "No, nobody can seriously promise that. The analysis covers the most common risks and clearly lists what was not checked.",
      },
      {
        question: "Can I keep using my AI tool afterwards?",
        answer: "Yes. The goal is for you to keep moving forward on your own, with a safer base and a few simple rules.",
      },
    ],
  },
};
