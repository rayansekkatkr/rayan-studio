import type { ServiceRecord } from "./types";

export const aiBuiltApp: ServiceRecord = {
  key: "ai-built-app",
  slug: { fr: "application-creee-avec-ia", en: "ai-built-app-review" },
  eyebrow: { fr: "Application créée avec l'IA", en: "AI-built apps" },
  title: {
    fr: "Votre application marche en démo. Vérifions qu'elle tient avec de vrais clients.",
    en: "Your app works in the demo. Let's make sure it holds up with real customers.",
  },
  description: {
    fr: "Vous avez créé votre application avec Lovable, Bolt, Cursor ou Claude Code. Je la relis, je vous explique en mots simples ce qui est solide et ce qui est risqué, puis je répare ce que vous choisissez.",
    en: "You built your app with Lovable, Bolt, Cursor or Claude Code. I review it, explain in plain words what is solid and what is risky, then fix what you choose.",
  },
  seo: {
    fr: {
      title: "Audit d'application créée avec l'IA (Lovable, Cursor)",
      description:
        "Faites relire votre application Lovable, Bolt, Cursor ou Claude Code par un ingénieur : accès aux données, paiements, sauvegardes. Bilan en mots simples.",
    },
    en: {
      title: "AI-built app review (Lovable, Bolt, Cursor)",
      description:
        "Have an engineer review your Lovable, Bolt, Cursor or Claude Code app: data access, payments, backups. A report in plain words, then fixes if you want them.",
    },
  },
  benefits: {
    fr: [
      { title: "Vous savez où vous en êtes", body: "Un plan visuel de votre application et trois priorités, expliquées sans jargon." },
      { title: "Vous gardez la main", body: "Des demandes prêtes à coller dans votre outil d'IA, ou une réparation faite par moi." },
      { title: "Vous parlez à un humain", body: "La même personne relit, explique et répare." },
    ],
    en: [
      { title: "You know where you stand", body: "A visual map of your app and three priorities, explained without jargon." },
      { title: "You stay in control", body: "Requests ready to paste into your AI tool, or a fix done by me." },
      { title: "You talk to a human", body: "The same person reviews, explains and fixes." },
    ],
  },
  problem: {
    fr: "L'IA construit vite, mais elle ne vous dit pas toujours ce qu'elle a laissé de côté. Un client peut-il voir les données d'un autre ? Que se passe-t-il si un paiement échoue, ou si la base de données disparaît ?",
    en: "AI builds fast, but it does not always tell you what it left out. Can one customer see another customer's data? What happens if a payment fails, or if the database disappears?",
  },
  problemHighlight: {
    fr: "Un client peut-il voir les données d'un autre ?",
    en: "Can one customer see another customer's data?",
  },
  useCasesTitle: { fr: "Ce que je vérifie", en: "What I check" },
  useCases: {
    fr: [
      { title: "Accès aux données", body: "Chaque utilisateur ne voit que ce qui lui appartient." },
      { title: "Connexion et comptes", body: "Inscription, mot de passe oublié, droits d'administration." },
      { title: "Clés et secrets", body: "Aucune clé privée visible depuis le navigateur." },
      { title: "Paiements", body: "Un paiement réussi, échoué ou remboursé donne le bon résultat." },
      { title: "Sauvegardes", body: "Vos données sont copiées ailleurs et peuvent être restaurées." },
      { title: "Coûts", body: "Des limites évitent une mauvaise surprise sur la facture d'IA ou d'hébergement." },
      { title: "Pannes", body: "Une alerte vous prévient avant vos clients." },
      { title: "Mises à jour", body: "Une modification ratée peut être annulée rapidement." },
    ],
    en: [
      { title: "Data access", body: "Each user only sees what belongs to them." },
      { title: "Sign-in and accounts", body: "Sign-up, forgotten password, admin rights." },
      { title: "Keys and secrets", body: "No private key visible from the browser." },
      { title: "Payments", body: "A successful, failed or refunded payment leads to the right result." },
      { title: "Backups", body: "Your data is copied elsewhere and can be restored." },
      { title: "Costs", body: "Limits prevent a bad surprise on your AI or hosting bill." },
      { title: "Outages", body: "An alert reaches you before your customers do." },
      { title: "Updates", body: "A failed change can be undone quickly." },
    ],
  },
  approach: {
    fr: [
      "Vous me montrez l'application et me dites ce qui vous inquiète.",
      "Vous me donnez un accès en lecture. Je ne modifie rien pendant le bilan.",
      "Vous recevez le bilan et nous le parcourons ensemble.",
      "Vous choisissez : corriger avec votre IA, ou me confier les réparations sur devis.",
    ],
    en: [
      "You show me the app and tell me what worries you.",
      "You give me read-only access. I change nothing during the review.",
      "You receive the report and we go through it together.",
      "You choose: fix it with your AI tool, or hand me the repairs on a quote.",
    ],
  },
  engineering: {
    fr: [
      "Lecture du code et des règles d'accès à la base de données, pas seulement un scan automatique de l'adresse du site.",
      "Chaque point du bilan indique comment il a été constaté, et ce qui n'a pas pu être vérifié.",
      "Les corrections sont testées, puis livrées par petites étapes réversibles.",
      "Aucun test intrusif sans votre accord écrit.",
    ],
    en: [
      "Reading the code and the database access rules, not just an automated scan of the site address.",
      "Each finding states how it was observed, and what could not be checked.",
      "Fixes are tested, then shipped in small, reversible steps.",
      "No intrusive testing without your written consent.",
    ],
  },
  technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "Docker", "GitHub Actions"],
  faq: {
    fr: [
      {
        question: "Faut-il tout refaire ?",
        answer: "C'est rarement la bonne première étape. Le bilan sert justement à garder ce qui fonctionne et à ne réparer que ce qui met vos clients ou vos données en danger. Si une partie doit être refaite, je vous explique pourquoi.",
      },
      {
        question: "Je ne sais pas coder. Vais-je comprendre le bilan ?",
        answer: "Oui, il est écrit pour vous. Chaque point dit ce qui se passe, ce que cela change pour vos clients et quoi faire ensuite.",
      },
      {
        question: "Garantissez-vous qu'il ne restera aucune faille ?",
        answer: "Non, personne ne peut le promettre sérieusement. Le bilan couvre les risques les plus courants et liste clairement ce qui n'a pas été vérifié.",
      },
      {
        question: "Puis-je continuer à utiliser mon outil d'IA ensuite ?",
        answer: "Oui. L'objectif est que vous puissiez continuer à avancer seul, avec une base plus sûre et quelques règles simples.",
      },
    ],
    en: [
      {
        question: "Does everything need to be rebuilt?",
        answer: "That is rarely the best first step. The review is there to keep what works and only repair what puts your customers or data at risk. If a part must be rebuilt, I explain why.",
      },
      {
        question: "I can't code. Will I understand the report?",
        answer: "Yes, it is written for you. Each point says what happens, what it changes for your customers and what to do next.",
      },
      {
        question: "Do you guarantee there will be no flaw left?",
        answer: "No, nobody can seriously promise that. The review covers the most common risks and clearly lists what was not checked.",
      },
      {
        question: "Can I keep using my AI tool afterwards?",
        answer: "Yes. The goal is for you to keep moving forward on your own, with a safer base and a few simple rules.",
      },
    ],
  },
};
