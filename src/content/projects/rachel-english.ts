import type { ProjectRecord } from "./types";

// Client website, published with the client's approval, previous website included (given to Rayan
// on 2026-12-19). Every fact was checked on the live site that day. Audience, enquiries, reviews
// and fees belong to the client: never publish them here.
export const rachelEnglish: ProjectRecord = {
  key: "rachel-english",
  slug: "rachel-english",
  title: "Rachel English",
  kind: "mission",
  year: "2026",
  liveUrl: "https://www.rachelenglish-edu.com/",
  links: [{ label: { fr: "Voir le site", en: "Visit the website" }, href: "https://www.rachelenglish-edu.com/" }],
  heroImage: "/realisations/rachel-english.webp",
  // Both captures: 1440 px wide window, cropped to the top 610 px. No mobile pair: the only narrow
  // capture of the Wix site comes from a resized desktop window, not from a phone.
  beforeAfter: {
    before: "/realisations/rachel-english-before.webp",
    after: "/realisations/rachel-english-after.webp",
    caption: {
      fr: "Haut de la page d'accueil, sur ordinateur. Avant : l'ancien site sur Wix, le 3 décembre 2026. Après : le site en ligne, le 19 décembre 2026.",
      en: "Top of the home page, on a computer. Before: the previous website on Wix, on 3 December 2026. After: the live website, on 19 December 2026.",
    },
  },
  tone: "light",
  categories: {
    fr: ["Refonte de site", "École d'anglais"],
    en: ["Website redesign", "English academy"],
  },
  summary: {
    fr: "Refonte complète du site d'une école d'anglais pour adultes en Corée du Sud, en coréen, avec le contact sur KakaoTalk et la réservation sur Naver.",
    en: "Full redesign of the website of an English academy for adults in South Korea, in Korean, with enquiries on KakaoTalk and bookings on Naver.",
  },
  role: {
    fr: "Conception, développement et mise en ligne par le studio",
    en: "Designed, built and launched by the studio",
  },
  status: {
    fr: "Site en ligne",
    en: "Live website",
  },
  technologies: ["Astro", "TypeScript", "Cloudflare Workers", "Google Sheets"],
  challenge: {
    fr: [
      "L'école changeait de site et d'hébergeur. Les élèves, eux, devaient garder leurs liens et leurs habitudes.",
      "En Corée, une demande passe souvent par KakaoTalk et une réservation par Naver. Le parcours devait partir de là, sur un téléphone, plutôt que d'un formulaire.",
    ],
    en: [
      "The academy was changing both its website and its host. Students had to keep their links and their habits.",
      "In Korea, an enquiry often goes through KakaoTalk and a booking through Naver. The journey had to start there, on a phone, rather than with a form.",
    ],
  },
  challengeHighlight: {
    fr: "garder leurs liens et leurs habitudes",
    en: "keep their links and their habits",
  },
  solution: {
    fr: [
      "Pages refaites en coréen : présentation de l'école, cours, coaching de rédaction en ligne, avis et règlement.",
      "Sept pages de formation refaites : conversation, grammaire, TOEIC, TOEFL, IELTS, OPIc et TOEIC Speaking, junior.",
      "Un bouton KakaoTalk visible dès l'arrivée sur mobile, puis la réservation de visite sur Naver.",
      "Les horaires des coachs sont lus dans un Google Sheet. L'école les change sans passer par un développeur.",
      "Les cours enregistrés sont réunis sur une page, avec une recherche et des filtres par professeur, matière et période.",
      "Passage de Wix à Cloudflare, avec un retour en arrière préparé avant la bascule.",
    ],
    en: [
      "Pages rebuilt in Korean: about the academy, classes, online essay coaching, reviews and policies.",
      "Seven course pages rebuilt: conversation, grammar, TOEIC, TOEFL, IELTS, OPIc and TOEIC Speaking, junior.",
      "A KakaoTalk button visible on arrival on mobile, followed by visit booking on Naver.",
      "Coaches' schedules are read from a Google Sheet. The academy changes them without a developer.",
      "Recorded lessons are gathered on one page, with a search and filters by teacher, subject and period.",
      "Move from Wix to Cloudflare, with a way back prepared before the switch.",
    ],
  },
  capabilities: [
    {
      title: { fr: "Adresses conservées", en: "Addresses kept" },
      body: {
        fr: "Les pages principales gardent leur adresse. Les anciennes pages de leçons redirigent vers la nouvelle.",
        en: "The main pages keep their address. The old lesson pages redirect to the new one.",
      },
    },
    {
      title: { fr: "Lisible en coréen", en: "Readable in Korean" },
      body: {
        fr: "Une police coréenne servie par le site, et des titres coupés entre deux groupes de mots.",
        en: "A Korean typeface served by the site itself, and headings that break between phrases.",
      },
    },
  ],
  // The summary template shows neither productUx nor gallery.
  productUx: { fr: [], en: [] },
  engineering: {
    fr: [
      { title: "Contenu vérifié avant publication", body: "Un texte vide ou une photo sans description bloque la mise en ligne. La version précédente reste en place." },
      { title: "Accessibilité contrôlée", body: "Les pages indexées passent un contrôle automatique WCAG A et AA, sur mobile, sans erreur." },
    ],
    en: [
      { title: "Content checked before release", body: "An empty text or a photo without a description blocks the release. The previous version stays in place." },
      { title: "Accessibility checked", body: "The indexed pages pass an automatic WCAG A and AA check on mobile, with no error." },
    ],
  },
  outcome: {
    fr: ["Le nouveau site est en ligne sur le domaine de l'école depuis décembre 2026. Les pages que les élèves utilisaient restent accessibles ou sont redirigées."],
    en: ["The new website has been live on the academy's domain since December 2026. The pages students relied on are still there or redirect to their replacement."],
  },
  gallery: [],
};
