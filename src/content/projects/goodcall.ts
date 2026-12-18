import type { ProjectRecord } from "./types";

export const goodcall: ProjectRecord = {
  key: "goodcall",
  slug: "goodcall",
  title: "GoodCall",
  kind: "product",
  liveUrl: "https://goodcall.gg/en/",
  heroImage: "/realisations/goodcall.webp",
  year: "2026",
  links: [
    { label: { fr: "Voir le site", en: "Visit the website" }, href: "https://goodcall.gg/" },
    { label: { fr: "App Store", en: "App Store" }, href: "https://apps.apple.com/app/id6785190257" },
    {
      label: { fr: "Google Play", en: "Google Play" },
      href: "https://play.google.com/store/apps/details?id=com.rayansekkat.goodcall",
    },
  ],
  featuredOrder: 3,
  tone: "light",
  categories: {
    fr: ["Esport", "Pronostics", "Social", "Classements"],
    en: ["Esports", "Predictions", "Social", "Rankings"],
  },
  summary: {
    fr: "Application gratuite de pronostics esport (iOS, Android et web) couvrant LoL, Valorant et CS2.",
    en: "Free esports prediction app (iOS, Android and web) covering LoL, Valorant and CS2.",
  },
  seoDescription: {
    fr: "GoodCall, application gratuite de pronostics esport conçue par le studio pour iOS, Android et le web : LoL, Valorant, CS2 et classements entre joueurs.",
    en: "GoodCall, a free esports prediction app built by the studio for iOS, Android and the web, covering LoL, Valorant and CS2, with player rankings.",
  },
  role: {
    fr: "Conception, design et développement par le studio",
    en: "Designed, built and shipped by the studio",
  },
  status: {
    fr: "Produit du studio, en production",
    en: "Studio product, live",
  },
  technologies: ["NestJS", "Prisma", "PostgreSQL", "Redis", "Turborepo", "React Native"],
  challenge: {
    fr: [
      "Présenter beaucoup d'informations liées aux compétitions, pronostics et classements sans rendre l'expérience difficile à lire ou à utiliser sur mobile.",
    ],
    en: [
      "Present a large amount of information about competitions, predictions and rankings without making the experience hard to read or use on mobile.",
    ],
  },
  challengeHighlight: {
    fr: "sans rendre l'expérience difficile à lire",
    en: "without making the experience hard to read",
  },
  solution: {
    fr: [
      "Hiérarchiser les informations autour des matchs et pronostics.",
      "Créer des classements et mécaniques sociales lisibles malgré la densité de données.",
      "Conserver une identité esport forte sans sacrifier la clarté produit.",
    ],
    en: [
      "Prioritize information around matches and predictions.",
      "Build rankings and social mechanics that stay readable despite the data density.",
      "Keep a strong esports identity without sacrificing product clarity.",
    ],
  },
  capabilities: [
    {
      title: { fr: "Pronostics", en: "Predictions" },
      body: {
        fr: "Pronostics gratuits sur les matchs de LoL, Valorant et CS2.",
        en: "Free predictions on LoL, Valorant and CS2 matches.",
      },
      benefit: { fr: "Une prédiction se fait en quelques secondes sur mobile.", en: "A prediction takes seconds on mobile." },
    },
    {
      title: { fr: "Classements", en: "Leaderboards" },
      body: {
        fr: "Classements construits sur la justesse des pronostics.",
        en: "Rankings built on prediction accuracy.",
      },
      benefit: { fr: "Chaque joueur voit sa progression au fil de la saison.", en: "Every player sees their progress across the season." },
    },
    {
      title: { fr: "Ligues privées", en: "Private leagues" },
      body: {
        fr: "Compétitions entre amis dans des ligues privées.",
        en: "Competitions between friends in private leagues.",
      },
      benefit: { fr: "Les amis jouent entre eux, ce qui fait revenir.", en: "Friends compete together, which brings them back." },
    },
    {
      title: { fr: "Points sociaux", en: "Social points" },
      body: {
        fr: "Mécanique de points sans argent réel : la compétition reste sociale et gratuite.",
        en: "A points mechanic with no real money: the competition stays social and free.",
      },
      benefit: { fr: "Aucun argent en jeu : la compétition reste accessible.", en: "No money involved: the competition stays accessible." },
    },
    {
      title: { fr: "Expérience multi-jeux", en: "Multi-game experience" },
      body: {
        fr: "Une même expérience de pronostic à travers plusieurs jeux esport.",
        en: "One prediction experience across several esports titles.",
      },
      benefit: { fr: "Un seul compte pour suivre plusieurs jeux.", en: "One account to follow several games." },
    },
  ],
  productUx: {
    fr: [
      "Les matchs et pronostics forment l'unité de base de l'interface : chaque écran répond à « sur quoi je peux parier mon pronostic maintenant ».",
      "La densité de données des classements est maîtrisée par une hiérarchie typographique stricte plutôt que par la suppression d'information.",
      "L'expérience est conçue mobile d'abord, avec une application native et des interactions courtes.",
    ],
    en: [
      "Matches and predictions are the basic unit of the interface: every screen answers what can be predicted right now.",
      "The data density of rankings is controlled through strict typographic hierarchy rather than removing information.",
      "The experience is designed mobile first, with a native app and short interactions.",
    ],
  },
  engineering: {
    fr: [
      {
        title: "Monorepo Turborepo",
        body: "API, application mobile et back-office partagent un monorepo avec des packages communs typés.",
      },
      {
        title: "API NestJS + Prisma",
        body: "L'API NestJS s'appuie sur Prisma et PostgreSQL pour les matchs, pronostics, points et classements.",
      },
      {
        title: "Redis",
        body: "Utilisé côté API pour les besoins de cache et de coordination.",
      },
      {
        title: "Application mobile React Native",
        body: "Application native construite avec React Native et Expo, sur la même API que le web.",
      },
    ],
    en: [
      {
        title: "Turborepo monorepo",
        body: "API, mobile app and back office share one monorepo with typed common packages.",
      },
      {
        title: "NestJS + Prisma API",
        body: "The NestJS API relies on Prisma and PostgreSQL for matches, predictions, points and rankings.",
      },
      {
        title: "Redis",
        body: "Used on the API side for caching and coordination needs.",
      },
      {
        title: "React Native mobile app",
        body: "Native app built with React Native and Expo, on the same API as the web.",
      },
    ],
  },
  outcome: {
    fr: [
      "Le produit livre une expérience de pronostic esport complète et gratuite : matchs, pronostics, points, classements et ligues privées, sur web et mobile.",
      "Les applications iOS et Android sont publiées sur l'App Store et Google Play, avec une interface en six langues : français, anglais, espagnol, italien, portugais (Brésil) et coréen.",
      "Un barème fixe pour tous les matchs (+10 pour le bon vainqueur, +15 pour le score exact), sans mise ni cote, avec classements mondial, régional et par saison.",
    ],
    en: [
      "The product delivers a complete, free esports prediction experience: matches, predictions, points, rankings and private leagues, on web and mobile.",
      "The iOS and Android apps are published on the App Store and Google Play, with an interface in six languages: French, English, Spanish, Italian, Portuguese (Brazil) and Korean.",
      "A fixed scoring system for every match (+10 for the right winner, +15 for the exact score), with no stakes or odds, plus global, regional and season leaderboards.",
    ],
  },
  screens: [
    {
      title: { fr: "Le site et l'application", en: "The website and the app" },
      items: [
        {
          src: "/realisations/goodcall.webp",
          alt: {
            fr: "GoodCall : page d'accueil avec les écrans de l'application",
            en: "GoodCall: home page with the app screens",
          },
          frame: "browser",
          width: 2400,
          height: 1350,
        },
        {
          src: "/realisations/goodcall-classements.webp",
          alt: {
            fr: "GoodCall : classements mondial, région et saison dans l'application mobile",
            en: "GoodCall: global, regional and season leaderboards in the mobile app",
          },
          frame: "browser",
          width: 2400,
          height: 1500,
        },
      ],
    },
  ],
  gallery: [
    {
      src: "/realisations/goodcall-classements.webp",
      alt: {
        fr: "GoodCall : écran des classements mondial, région et saison dans l'application mobile",
        en: "GoodCall: global, regional and season leaderboards in the mobile app",
      },
    },
  ],
  next: "pick4me",
};
