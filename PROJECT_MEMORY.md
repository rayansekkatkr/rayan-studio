# Rayan Studio - Memoire Projet

Derniere mise a jour: 2026-10-03

Ce fichier sert de memoire vivante pour le projet. A chaque chantier important, le mettre a jour avant de terminer: etat du site, decisions, points techniques, risques, prochaine etape.

## CURRENT PUBLIC SITE POSITIONING - 2026-08-12

The validated public Rayan Studio website positioning is now a premium independent software and digital studio, approximately 70% software and 30% premium web.

Public-site priorities:
- software first: SaaS, web applications, MVPs, APIs/backends, automation/AI, DevOps/cloud;
- premium website creation/redesign remains a clear secondary entry point;
- present Rayan Studio honestly as an independent studio with direct founder involvement, never as a fabricated large agency;
- no public fixed prices; use the `Offres` model and quote after project framing;
- never invent metrics, testimonials, client logos, team size or outcomes;
- public FR/EN marketing copy must not use the em dash character;
- preserve the 70 `/site/[sector]/[city]` local SEO pages as a separate acquisition surface with their local/TPE intent;
- preserve existing outreach/prospection constraints unless a separate approved change explicitly modifies them.

This section supersedes older TPE-first instructions for the main public website only. Historical records, local SEO intent and prospection-specific rules remain historical/operational context and must not be rewritten merely to match the new homepage positioning.

## Resume Executif

Rayan Studio est un site Next.js 14 (FR/EN) qui presente un studio independant de Product & Software Engineering, founder-led : applications web et SaaS, MVP, APIs/backends, automatisation et IA, DevOps/cloud, et en second plan sites web premium et refontes (voir la section de positionnement ci-dessus, validee le 2026-08-12). Le site vend un interlocuteur unique du cadrage a la mise en production, avec des etudes de cas (Pick4Me, Pont Factur-X, GoodCall, DocExtract, Manteigaria en concept assume), une methode, des offres sans prix public et deux formulaires (contact, qualification projet).

Les paragraphes historiques ci-dessous (cible TPE/commerces locaux, refonte de sites vitrines, tarifs) decrivent des etats anterieurs du site. Ils restent utiles pour comprendre les 70 landings locales et le journal, mais ne sont plus le positionnement du site principal.

Objectif business personnel: atteindre au minimum 1000 a 1500 EUR de revenus mensuels nets/viables pour subvenir aux besoins du fondateur vivant en Coree du Sud. La strategie doit donc privilegier des offres simples a vendre, une acquisition directe et un volume de projets realiste pour une personne seule.

Deux chantiers actifs:

1. Refonte graphique et narrative du site.
2. Amelioration du workflow d'outreach email.

Spec de refonte active: `docs/superpowers/specs/2026-06-09-rayan-studio-refonte-positionnement-design.md`.

## Stack Et Commandes

- Framework: Next.js 14.2.5 avec App Router.
- Langage: TypeScript strict, React 18.
- Styling: Tailwind CSS, classes globales dans `src/app/globals.css`.
- UI: composants locaux type shadcn dans `src/components/ui`, Radix Accordion, lucide-react, Embla carousel.
- Motion: framer-motion.
- Tracking: Google Analytics via `NEXT_PUBLIC_GA_ID`, consentement cookies, evenements custom.
- Contact entrant: route API Next.js vers Brevo.
- Outreach sortant: script Node.js dans `scripts/outreach.js`, lance par GitHub Actions.

Commandes utiles:

```bash
npm run dev
npm run build
npm run lint
git diff --check
```

Note de verification connue: d'anciennes sessions ont observe que `next lint` et `tsc` peuvent rester bloques dans l'environnement sandbox. `git diff --check` reste un controle rapide fiable pour les changements de format.

## Structure Actuelle

### Pages et routing

- `src/app/page.tsx`: redirige vers `/fr` ou `/en` selon `accept-language`.
- `middleware.ts`: redirection racine `/` vers `/fr` ou `/en`.
- `src/app/[locale]/page.tsx`: page d'accueil localisee FR/EN.
- `src/app/[locale]/a-propos-methodologie-preuves/page.tsx`: page de confiance, methode et preuves.
- `src/app/a-propos-methodologie-preuves/page.tsx`: version non localee de la page confiance.
- `src/app/mentions-legales/page.tsx`, `src/app/politique-confidentialite/page.tsx`, `src/app/cgv/page.tsx`: pages legales.
- `src/app/sitemap.ts`: sitemap avec routes principales et pages SEO locales.
- `src/app/robots.ts`: robots + sitemap.

### Homepage

`src/components/site/HomePage.tsx` assemble:

1. `Navbar`
2. `Hero`
3. `ProblemSolution`
4. `Services`
5. `Showcase`
6. `Process`
7. `Pricing`
8. `Testimonials`
9. `Faq`
10. `Contact`
11. `Footer`

La page ajoute aussi:

- Schema.org `ProfessionalService`, `LocalBusiness`, `Service`, `FAQPage`.
- `FunnelTracking` pour vues de sections et profondeur de scroll.
- Fonds fixes `hero-aurora` et `hero-vignette`.

### Donnees marque

Source de verite: `src/lib/brand.ts`

- Nom: Rayan Studio.
- Fondateur: Rayan Sekkat.
- Email: `rayan.sekkat@gmail.com`.
- WhatsApp: `+33 6 36 36 56 96`.
- URL fallback: `https://rayanstudios.com`.

### Internationalisation

Source: `src/lib/i18n.ts`

- Locales supportees: `fr`, `en`.
- `normalizeLocale` retourne `fr` si l'entree commence par `fr`, sinon `en`.
- La plupart des contenus homepage sont definis directement dans chaque composant.

## Etat Visuel Actuel

Direction actuelle:

- Direction "atelier de refonte web": papier chaud, grille discrete, encre noire, accent corail, aplats francs.
- Typographies Google: Plus Jakarta Sans et Sora, avec un wordmark `Rayan Studio` en serif italique via `.brand-wordmark`.
- Navbar papier pleine, monogramme `RS`, boutons francs avec ombre corail.
- Hero editorial compact: promesse de refonte, CTA diagnostic, bloc avant/apres et diagnostic inclus visibles dans le premier ecran desktop.
- Hero niveau 2: dossier de refonte, plan de relance web, audit visuel, SEO/DNS/deploiement, hebergement/VPS et technique prise en charge visibles dans le premier ecran.
- Realisations niveau 2: cartes transformees en mini dossiers client avec probleme, intervention, resultat, preuve, et scopes de travail sur le projet actif.
- Process niveau 2: passage a 5 etapes avec diagnostic, structure/maquette, design/dev, SEO/DNS/VPS, deploiement/support.
- Tarifs niveau 2: chaque offre ouvre une modale de demande rapide contextualisee, avec l'offre preselectionnee et un message pre-rempli selon la langue.
- Contact niveau 2: le diagnostic gratuit annonce maintenant un livrable concret: reponse sous 24h, 3 priorites d'action, capture commentee et plan de correction simple.
- Favicon remplace par un monogramme `RS` en encre/corail.
- Assets portfolio: `public/realisations/*.png`.
- Section temoignages remplacee par des retours synthetises sans portraits repetes, pour eviter l'effet faux temoignages et renforcer la credibilite.

Diagnostic:

- Le site a quitte l'ancien langage bleu/glassmorphism sur les sections principales de la home.
- Le fond doit rester doux: grille et chaleur subtiles, sans rupture trop radicale entre hero et sections.
- Les cartes doivent rester coherentes avec la DA: moins d'arrondis, moins de blur bleu, plus de papier, bordures encre et accent corail.
- Deux composants UI non utilises sur la home peuvent encore contenir des couleurs bleues historiques: `src/components/ui/logos3.tsx` et `src/components/ui/carousel-embla.tsx`.

Principes de refonte a garder:

- Premier ecran = experience utile et commerciale, pas une landing marketing vague.
- Montrer concretement le travail: avant/apres, captures, diagnostics, checklist de refonte.
- Eviter une palette mono-bleue et les effets decoratifs trop attendus.
- Garder les CTA clairs: maquette gratuite, WhatsApp, demande de refonte.
- Ne pas perdre les acquis SEO, schema.org, i18n, contact et tracking.

## Tunnel Commercial

### Contact entrant

Composants:

- Formulaire: `src/components/site/Contact.tsx`.
- API: `src/app/api/contact/route.ts`.
- Analytics: `src/lib/analytics.ts`.

Champs formulaire:

- Prenom (`firstName`, requis).
- Besoin principal (`projectType`): creation, refonte, pas encore sur.
- Type de commerce (`businessType`, requis).
- Email (`email`, requis).
- URL du site actuel (`siteUrl`, optionnel, champ visible).
- Message (`message`, requis).
- Honeypot `companyWebsite` (champ cache anti-bot, a ne pas confondre avec `siteUrl`).

Promesse de diagnostic:

- Le bloc contact precise ce que le prospect recoit avant tout devis: 3 priorites d'action, une capture commentee, un plan de correction simple et une reponse sous 24h.
- Version anglaise equivalente: 3 action priorities, annotated screenshot, simple correction plan.

Securite/qualite:

- Honeypot anti-bot.
- Rate limit memoire par IP: 5 requetes / 10 minutes.
- Validation email simple.
- Sanitization et echappement HTML.
- Envoi Brevo vers `BREVO_TO_EMAIL`.

Variables d'environnement attendues:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_SITE_LAST_MODIFIED`
- `BREVO_API_KEY`
- `BREVO_SENDER_EMAIL`
- `BREVO_SENDER_NAME`
- `BREVO_TO_EMAIL`
- `BREVO_SUBJECT`

Point de debug connu: si `/api/contact` retourne 502 en local avec Brevo, verifier les IP autorisees dans Brevo. Le compte peut refuser l'appel API avec `unrecognised IP address` si l'IP actuelle ou l'IP du serveur n'est pas whitelist.

### Tracking

- `FunnelTracking` emet `scroll_depth` a 25, 50, 75, 90%.
- `FunnelTracking` emet `section_view` pour les sections homepage.
- CTA principaux trackes: hero, contact, projet showcase, email, WhatsApp.
- Consentement cookies gere dans `CookieConsent`.

## SEO Et Preuves

SEO existant:

- Metadata globale dans `src/app/layout.tsx`.
- Metadata localisee dans `src/app/[locale]/page.tsx`.
- Pages services SEO phase 1:
  - `/fr/refonte-site-internet`
  - `/fr/creation-site-vitrine`
  - `/fr/site-internet-petite-entreprise`
  - `/en/website-redesign`
  - `/en/small-business-website`
- Pages services SEO phase 2 contenu:
  - `/fr/cout-refonte-site-internet-petite-entreprise`
  - `/fr/checklist-refonte-site-internet`
  - `/en/small-business-website-redesign-cost`
- Schema.org homepage.
- Schema.org `Service` + `FAQPage` sur les pages services.
- Sitemap dynamique avec pages locales.
- Sitemap enrichi avec les pages services et alternates localisees quand une page equivalente existe.
- Pages locales generees a partir de:
  - `src/lib/local-seo.ts`
  - `src/lib/local-seo-content.js`
  - `src/components/site/LocalSeoLanding.tsx`
- Pages services generees a partir de:
  - `src/lib/service-seo.js`
  - `src/app/[locale]/[service]/page.tsx`
  - `src/components/site/ServiceSeoPage.tsx`

Cibles locales actuelles:

- Villes: Paris, Marseille, Lyon, Toulouse, Nice, Nantes, Montpellier, Strasbourg, Bordeaux, Lille.
- Secteurs: restaurant, cafe, hotel, boulangerie, patisserie, bar, commerce local.

SEO local phase 2:

- Les pages `/site/[sector]/[city]` utilisent maintenant un contenu enrichi par ville et par secteur: contexte local, intention commerciale, points a corriger, checklist et preuve adaptee.
- Les metadata title/description sont generees par `buildLocalSeoContent` pour eviter des pages trop proches.
- Objectif: rendre les 70 pages locales plus utiles et moins fines avant de travailler les pages geographiques ou les backlinks.

SEO phase 3:

- Verification Google Search Console preparee via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` et `metadata.verification.google`.
- Checklist post-deploiement creee dans `docs/seo-search-console-checklist.md`: verification, sitemap, pages prioritaires, requetes a suivre, rythme de suivi.
- Objectif: mesurer impressions, indexation et CTR avant de produire davantage de contenu.

SEO phase 4:

- Ajout de pages contenu intentionnelles pour capter les recherches de budget et de preparation de refonte.
- Les nouvelles pages restent prudentes: pas de faux chiffres clients, seulement des fourchettes commerciales deja presentes dans l'offre et des explications de perimetre.

Preuves actuelles:

- Page methode/preuves avec cas synthetises: hotel, cafe, boulangerie.
- Showcase avec Pick4Me en premier, puis Manteigaria, DocExtract, Pont Factur-X. Stampeo a ete retire de la selection "Projet actif".
- Pack commercial dans `docs/pack-commercial-rayan-studio.txt`.

Point a surveiller:

- Les preuves chiffrees doivent rester defendables. Si elles sont synthetiques ou issues de retours clients, garder une formulation prudente et ne pas presenter comme analytics audites si ce n'est pas le cas.
- Les 70 pages locales peuvent etre utiles, mais leur contenu reste proche. Priorite suivante SEO: enrichir les pages locales les plus importantes ou reduire l'indexation des combinaisons faibles pour eviter le contenu trop fin.

## Outreach Email

Fichiers:

- Script: `scripts/outreach.js`.
- Opportunites plateformes freelance: `scripts/freelance-opportunities.js`.
- Humanizer messages: `scripts/message-humanizer.js`.
- Rapports de session workflows: `scripts/workflow-session-report.js` et `scripts/workflow-session-reports/`.
- Dependances: `scripts/package.json`.
- Historique contacts: `scripts/contacted.json`.
- Automatisation: `.github/workflows/daily-outreach.yml`.
- Scan manuel/programme de missions: `.github/workflows/freelance-opportunities.yml`.
- Guide: `docs/prospection-plateformes-freelance.md`.
- Guide rapports workflow: `docs/workflow-session-reports.md`.

Fonctionnement actuel:

1. GitHub Action lance le script en semaine a 08:00 UTC, avec des options manuelles pour dry-run, volume, groupes de marches et profondeur de scan.
2. Le script selectionne des couples categorie + marche, sans obligation de choisir une ville.
3. Les marches sont separes en deux groupes: francophone et anglophone.
4. Il cherche des entreprises via Google Places Text Search.
5. Il recupere les details Google Place: nom, adresse, site web, telephone.
6. Si un site existe, il scanne le HTML pour trouver des candidats email.
7. L'extraction priorise `mailto:`, puis le HTML, avec filtres anti-faux positifs: fichiers image/assets (`@2x.png`, `@2x.webp`, etc.), placeholders (`name@email.com`, `john.doe@gmail.com`, etc.), domaines d'exemple, emails techniques et domaines tiers de scripts comme Clearbit.
8. Avant envoi ou ajout candidat, le script verifie que le domaine de l'email peut recevoir du mail via DNS MX, puis fallback A/AAAA.
9. La langue de l'email depend du marche detecte: `fr` pour les marches francophones, `en` pour les marches anglophones, avec lien vers `/fr` ou `/en`.
10. Il envoie l'email via Gmail/Nodemailer ou le marque `dry-run`.
11. Apres envoi reel, il ajoute le placeId et les infos au fichier `contacted.json` sous forme de fiche CRM minimale: `status`, `lifecycleStage`, `firstContactedAt`, `lastContactedAt`, `nextFollowUpAt` a J+7 et `timeline`.
12. La GitHub Action commit et push la liste de contacts mise a jour.

Opportunites plateformes freelance:

1. Le script `scripts/freelance-opportunities.js` scanne des URLs publiques ou des fichiers HTML sauvegardes via `FREELANCE_SEARCH_URLS` ou `FREELANCE_SOURCE_FILE`.
2. Sans URL fournie, il cherche lui-meme sur un catalogue de plateformes publiques: Codeur, 404Works, Freelancer, PeoplePerHour et RemoteOK. Upwork et We Work Remotely restent disponibles en override manuel, mais ne sont plus dans le catalogue automatique car les pages publiques renvoient souvent HTTP 403.
3. Le scoring/recherche est maintenant aligne sur le CV full-stack / DevOps de Rayan: plateformes web, SaaS/admin, API integrations, paiements, automation, Next.js/React/Node, Docker, Kubernetes, CI/CD, VPS/cloud, DNS/SSL, maintenance, deploiement, refonte et SEO local.
4. Il extrait les missions via JSON-LD et liens HTML, puis filtre les demandes proches de l'offre: creation/refonte de site, full-stack web, DevOps, API, maintenance, deploiement, SEO local, mobile/conversion.
5. Contrainte dure: Rayan etant en Coree du Sud, le rapport ne doit garder que des missions en teletravail. Les missions sur site, presentiel, hybrides ou sans mention claire remote/teletravail sont exclues par defaut.
6. Il score chaque opportunite et genere un `proposalDraft` a coller manuellement dans Malt, Codeur ou une autre plateforme.
7. Il n'envoie aucun message automatiquement: la reponse doit rester relue et adaptee a la mission.
8. Le workflow `freelance-opportunities.yml` peut etre lance manuellement sans URL et tourne aussi en cron avec le catalogue par defaut. `FREELANCE_PLATFORMS`, `FREELANCE_SEARCH_QUERIES` et `FREELANCE_SEARCH_URLS` servent seulement a ajuster ou remplacer la recherche. `FREELANCE_REQUIRE_REMOTE=true` reste force dans le workflow.

Humanizer:

- `scripts/message-humanizer.js` passe sur les emails froids et les brouillons de reponse plateforme avant envoi/ecriture dans le rapport.
- Objectif: retirer le ton marketing ou trop "agence", garder les faits utiles, et produire un message court, humain et relisible avant action.
- Le module reste local et deterministe, sans API externe, pour eviter de transmettre des donnees prospects a un service tiers.

Rapports de session GitHub Actions:

- Chaque workflow d'acquisition ecrit maintenant un rapport de session via `scripts/workflow-session-report.js`.
- `daily-outreach.yml` genere `scripts/workflow-session-reports/daily-outreach-latest.md` et `.json`.
- `freelance-opportunities.yml` genere `scripts/workflow-session-reports/freelance-opportunities-latest.md` et `.json`.
- Les rapports sont produits avec `if: always()`, donc meme si la recherche ou l'envoi echoue, le workflow tente d'ecrire un resume: statut, event, branche, commit, run GitHub, compteurs principaux et erreurs.
- Les commits automatiques incluent maintenant aussi `scripts/workflow-session-reports/`.

Configuration attendue:

- `GOOGLE_PLACES_API_KEY`
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`

Limites actuelles identifiees:

- Le ciblage reste large: les categories et marches tournent mecaniquement.
- Le message email est peu personnalise et peut ressembler a un cold email generique.
- Scoring encore simple: presence d'un site, email, telephone et adresse; pas encore de vraie qualification visuelle/technique du site.
- Suivi de statut partiel: les nouveaux envois ont une fiche CRM minimale, mais les reponses, desabonnements, bounces et prospects interesses restent a renseigner/automatiser.
- Controle de delivrabilite partiel seulement: le DNS du domaine est verifie, mais l'existence exacte d'une boite email precise ne peut pas etre garantie sans envoi ou verification SMTP intrusive, souvent bloquee par les serveurs.
- Pas de controle de delivrabilite avance: warming, domaine dedie, SPF/DKIM/DMARC, limite par domaine, variance des objets.
- La gestion du desabonnement repose sur une reponse manuelle avec "Desabonnement".
- Le script scanne seulement la page d'accueil du site trouve.
- Le transport Gmail peut limiter la scalabilite et la reputation.

Pistes d'amelioration:

- Segmenter les cibles prioritaires: restaurants, hotels, boulangeries, cafes, bars.
- Ajouter un scoring avant envoi: site absent, site ancien, pas mobile-friendly apparent, email pro, ville prioritaire.
- Generer un email avec 1 observation personnalisee par prospect.
- Separer discovery, qualification, envoi et suivi dans des fichiers ou etapes distinctes.
- Enregistrer un journal plus riche que `contacted.json`.
- Ajouter un mode dry-run et un rapport quotidien.
- Ajouter une blacklist/desabonnement robuste.
- Considerer un domaine/email dedie avec SPF, DKIM, DMARC, et un outil transactionnel ou cold outreach adapte.
- Ajouter une vue simple du mini CRM ou exporter les fiches vers un tableur pour suivre les relances.

## Etat Git A Ne Pas Ecraser

Etat observe le 2026-06-09:

- Plusieurs fichiers sont deja modifies dans `src/app` et `src/components/site`.
- `.github/workflows/daily-outreach.yml` et `scripts/*` apparaissent a la fois en suppression indexee et en fichiers non suivis.
- `.agents/`, `.codex/`, `public/hero/blue-atmosphere.mp4`, `SoapBubbles.tsx`, `carousel-embla.tsx`, `logos3.tsx` sont non suivis.

Consigne de travail:

- Ne pas nettoyer le worktree sans demande explicite.
- Ne pas reverter les fichiers modifies par l'utilisateur.
- Avant une refonte, relire les fichiers touches et travailler avec l'etat courant.

## Chantiers Prioritaires

### Chantier 1 - Refonte du site

Objectif:

Transformer le site en vitrine d'atelier de refonte web credible, distinctive et orientee acquisition pour petites entreprises avec site date ou sans site.

Axes probables:

1. Nouvelle direction artistique globale.
2. Nouveau systeme de sections moins base sur les cartes glassmorphism.
3. Hero plus concret: audit/refonte/deploiement plutot que promesse abstraite.
4. Showcase plus fort: avant/apres, critiques visuelles, mini audits.
5. Process qui montre les metiers couverts: visuel, SEO, DNS, deploiement, VPS.
6. Pricing et contact plus orientes "diagnostic de mon site actuel".
7. SEO local conserve et enrichi.

Questions ouvertes:

- Quelle direction visuelle exacte choisir: editorial brutaliste, studio technique premium, atelier de refonte local, ou autre?
- Faut-il garder FR/EN ou prioriser uniquement FR pour convertir?
- Decision cible: petites entreprises/TPE avec site date ou sans site. Les commerces locaux restent inclus, mais ne sont plus l'unique angle.
- Objectif business: atteindre au minimum 1000 a 1500 EUR mensuels nets/viables.
- Quel niveau de preuve reelle peut-on afficher?

### Chantier 2 - Workflow outreach

Objectif:

Passer d'un envoi automatise basique a un systeme de prospection plus qualifie, plus personnalise et plus propre cote delivrabilite.

Axes probables:

1. Ciblage et scoring des prospects.
2. Enrichissement des donnees avant email.
3. Email personnalise et moins generique.
4. Journal de campagne exploitable.
5. Dry-run, rapport quotidien et securites anti-spam.
6. Gestion des desabonnements et exclusions.
7. Eventuel passage vers un domaine/outillage dedie.

Questions ouvertes:

- Volume vise par jour/semaine?
- Souhaites-tu privilegier qualite forte et peu d'emails, ou volume plus important?
- Est-ce que les reponses sont traitees manuellement dans Gmail ou dans un CRM/tableur?
- Veux-tu un workflow 100% GitHub Actions, ou un systeme plus complet avec dashboard/tableur?

## Regles De Mise A Jour

Quand un changement important est fait:

1. Ajouter une entree dans le journal ci-dessous.
2. Mettre a jour les sections impactees: visuel, SEO, contact, outreach, env vars, risques.
3. Noter les commandes de verification effectuees.
4. Noter les points non verifies pour eviter les faux "tout est OK".

## Journal

### 2026-06-09

- Analyse initiale du projet.
- Creation de cette memoire projet.
- Deux chantiers formalises: refonte graphique/narrative du site et amelioration du workflow outreach.
- Cible clarifiee: petites entreprises/TPE avec site date ou sans site, en gardant les commerces locaux dans la cible mais sans limiter le positionnement au CHR.
- Objectif business clarifie: viser au minimum 1000 a 1500 EUR de revenus mensuels nets/viables.
- Spec de refonte positionnement creee: `docs/superpowers/specs/2026-06-09-rayan-studio-refonte-positionnement-design.md`.
- Premiere passe visible de refonte locale: hero repositionne sur "Votre site date", fond papier/grille, accent corail, navigation "Diagnostic", offres `Refonte Pro` et `Creation Express`, tarifs alignes 700/1200 EUR, contact enrichi avec URL de site actuel.
- Verification premiere passe: `curl -I http://localhost:3000/fr` retourne 200, navigateur integre confirme le nouveau hero/offres et aucune erreur console au chargement.
- Verification principale: lecture des pages, composants site, routes SEO/contact, workflow GitHub Action et script outreach.
- Deuxieme passe suite aux captures utilisateur: hero compacte pour voir le premier ecran complet en desktop, fond global adouci, sections sorties du `min-height: 100svh`, badges/cartes harmonises en papier/encre/corail, navbar rendue plus visible, wordmark serif italique et favicon `RS` remplace.
- Verification deuxieme passe: `git diff --check` OK, `curl -I --max-time 8 http://localhost:3000/fr` retourne 200, `npm run lint` OK, scan DOM sans bleu historique calcule et sans overflow horizontal.
- Point non bloqueur: `npx tsc --noEmit` echoue encore sur deux composants non utilises/non suivis (`src/components/ui/carousel-embla.tsx`, `src/components/ui/logos3.tsx`) qui importent `embla-carousel-react` et `embla-carousel-auto-scroll` absents.

### 2026-06-10

- Passe "direction artistique niveau 2" lancee apres validation utilisateur.
- Hero renforce en bloc atelier/diagnostic: `Dossier de refonte`, `Plan de relance web`, audit visuel, parcours mobile, SEO/DNS/deploiement, hebergement/VPS et deploiement propre.
- Realisations transformees en dossiers client plus credibles: probleme, intervention, resultat, preuve, et scopes de travail pour chaque projet actif.
- Process passe a 5 etapes avec signal technique explicite: diagnostic, structure/maquette, design/developpement, SEO/DNS/VPS, deploiement/support.
- Tarifs/contact/metadata rapproches du positionnement refonte TPE: site date, premier site, SEO local, DNS, hebergement, VPS, mise en ligne.
- Page `a-propos-methodologie-preuves` et `LocalSeoLanding` harmonisees pour eviter un retour aux anciens bleus/arrondis.
- Verification: `git diff --check` OK, `npm run lint` OK, `curl -I --max-time 8 http://localhost:3000/fr` retourne 200, scan DOM confirme les marqueurs de contenu et pas d'overflow horizontal.
- Point non bloqueur maintenu: `npx tsc --noEmit` echoue sur les imports Embla absents dans `src/components/ui/carousel-embla.tsx` et `src/components/ui/logos3.tsx`.
- Limite outil: la capture screenshot du navigateur integre a timeoute cote CDP, mais les checks DOM/rendu texte confirment le chargement des sections modifiees.
- Micro-correction hero apres capture utilisateur: hero reduit a `84dvh`, titre raccourci et limite a `4.45rem`, grille/panneaux/diagnostic compactes pour voir davantage de page dans le premier ecran.
- Micro-correction Services apres capture utilisateur: cards `Refonte Pro` et `Creation Express` forcees en hauteur egale via wrappers `h-full`, et fond damier remplace par un fond papier plus sobre.
- Correction navigation navbar: les liens d'ancre utilisent maintenant un scroll controle dans `Navbar.tsx` pour tenir compte de la navbar fixe, centrer les sections quand elles rentrent dans le viewport, et mieux cadrer les grandes sections desktop/mobile.
- Correction navigation navbar v2: le scroll controle vise maintenant le debut du contenu reel des sections (`padding-top` exclu), afin d'eviter le grand vide sous la navbar. Lien `FAQ` ajoute a la navbar desktop/mobile.

### 2026-06-12

- Stabilisation technique apres refonte: `npx tsc --noEmit` reproduisait une erreur sur deux composants UI presents dans `src/components/ui` mais dependants de paquets Embla absents.
- Cause racine: `tsconfig.json` inclut tous les fichiers `*.tsx`; meme si `src/components/ui/carousel-embla.tsx` et `src/components/ui/logos3.tsx` ne sont pas encore utilises dans la homepage, ils cassent le typecheck tant que leurs dependances ne sont pas dans `package.json`.
- Correctif applique: ajout de `embla-carousel-react` et `embla-carousel-auto-scroll` dans les dependances pour conserver ces composants sans casser TypeScript.
- Verification: `npx tsc --noEmit` OK, `npm run lint` OK, `npm run build` OK, `git diff --check` OK.
- Point a surveiller: `npm install` signale 8 vulnerabilites dans l'arbre npm global du projet. Ne pas lancer `npm audit fix --force` sans verifier les effets sur Next.js.

### 2026-06-13

- Ajustement showcase: Pick4Me devient le premier projet actif FR/EN et Stampeo est retire de la selection visuelle du bloc "Projet actif".
- Phase SEO mesure/indexation: ajout du support Search Console par variable d'environnement et checklist d'audit post-deploiement.
- Correction temoignages: suppression du mur de portraits dupliques et remplacement par une section statique de retours synthetises + rythme de preuve.
- Prochaine etape recommandee: QA finale desktop/mobile puis chantier outreach (scoring prospects, personnalisation email, suivi des relances).
- Outreach v1 sites dates: le script `scripts/outreach.js` vise maintenant explicitement les prospects avec site existant + email trouvable, ajoute `DRY_RUN=true`, `MAX_EMAILS_PER_DAY`, `DELAY_BETWEEN_EMAILS_MS`, un scoring simple et un rapport `scripts/outreach-report.json`.
- Email outreach repositionne sur le diagnostic gratuit d'un site date: clarte du message, mobile, SEO local, contact/conversion, DNS, hebergement et deploiement.
- Securite: en `DRY_RUN=true`, aucun email n'est envoye et `scripts/contacted.json` n'est pas modifie.
- GitHub Action outreach: le rapport quotidien `scripts/outreach-report.json` est ajoute au commit automatique avec `scripts/contacted.json`. Le declenchement manuel `workflow_dispatch` a maintenant `dry_run=true` par defaut et un input `max_emails`, pour tester sans envoyer d'emails reels.
- Verification outreach: `node --check scripts/outreach.js` OK, `GOOGLE_PLACES_API_KEY=dummy DRY_RUN=true MAX_EMAILS_PER_DAY=1 node outreach.js` OK depuis `scripts/` avec 0 resultat attendu, car cle Google factice.
- Point a surveiller: `npm install` dans `scripts/` signale 1 vulnerabilite high. Ne pas lancer `npm audit fix --force` sans verifier l'impact sur `nodemailer`/`axios`.
- Outreach v2 ton humain: le mail envoye est maintenant plus court, plus personnel et moins "agence/IA". Ajout d'une version texte (`text`) en plus du HTML, objets variables (`Petite question sur votre site`, `Au sujet du site de ...`, `Votre site web`) et HTML volontairement simple pour ressembler a un vrai email.
- Test ajoute: `scripts/outreach.test.js` verifie que `buildEmailContent` produit un message texte court, humain, avec mention du prospect, formule de sortie simple et sans vocabulaire marketing trop generique.
- Outreach v3 extraction nationale: la recherche ne choisit plus une ville. Le script cherche maintenant plusieurs categories au niveau national avec des requetes comme `restaurant France`, `boulangerie France`, etc., pagine Google Places, deduplique les fiches et scanne davantage de sites.
- Separation extraction/envoi: `MAX_EMAILS_TO_EXTRACT` et `MAX_PLACES_TO_SCAN` controlent le volume de leads extraits dans le rapport, tandis que `MAX_EMAILS_PER_DAY` garde une limite stricte sur le nombre d'emails reellement envoyes/prepares.
- GitHub Action outreach enrichie: le declenchement manuel permet maintenant de regler `search_targets_per_run`, `target_market_groups`, `max_places_to_scan` et `max_emails_to_extract`, en plus de `dry_run` et `max_emails`.
- Outreach v4 marches francophones/anglophones: le script ne s'arrete plus a la France. Il cible des marches francophones (France, Belgique francophone, Suisse romande, Luxembourg, Quebec) et anglophones (United Kingdom, Ireland, United States, Canada, Australia, New Zealand).
- Categories localisees: les requetes utilisent les categories francaises pour les marches francophones et les categories anglaises pour les marches anglophones.
- Emails bilingues: `buildEmailContent` produit maintenant un email francais pour `language=fr` et anglais pour `language=en`, avec liens vers `/fr` ou `/en`.
- GitHub Action outreach: ajout de `target_market_groups` et `search_targets_per_run` pour choisir les groupes (`francophone,english`) et le nombre de recherches `categorie + marche` par run.
- Conversion contact: le bloc contact annonce le livrable du diagnostic gratuit avec reponse sous 24h, 3 priorites d'action, capture commentee et plan simple. Test dedie: `scripts/conversion-diagnostic.test.js`.
- Outreach v5 mini CRM: les nouveaux envois reels creent maintenant une fiche de suivi dans `scripts/contacted.json` avec statut `sent`, etape `contacted`, timeline et relance conseillee a J+7. Les anciennes entrees restent compatibles et ne sont pas reecrites.
- SEO contenu phase 4: ajout des pages `/fr/cout-refonte-site-internet-petite-entreprise`, `/fr/checklist-refonte-site-internet` et `/en/small-business-website-redesign-cost`, generees par `src/lib/service-seo.js` et automatiquement reprises par le sitemap.

### 2026-06-27

- Mise en place du workflow "plateformes freelance" inspire d'une video/transcription sur la prospection Malt/Codeur: le projet dispose maintenant d'un scanner d'opportunites qui cherche lui-meme sur des plateformes publiques.
- Nouveau script: `scripts/freelance-opportunities.js`, avec catalogue par defaut Codeur/404Works/Upwork/Freelancer/PeoplePerHour, extraction JSON-LD/liens, scoring oriente refonte/site vitrine/SEO local/mobile, deduplication et brouillon de reponse manuelle avec lien portfolio.
- Nouveau workflow: `.github/workflows/freelance-opportunities.yml`, manuel sans URL ou programme avec le catalogue par defaut; les variables ne servent qu'a limiter/override les plateformes ou mots-cles.
- Nouvelle doc: `docs/prospection-plateformes-freelance.md`, avec usage local sans configuration, options de filtrage, rapport et regles anti-spam.
- Verification: `npm test` dans `scripts/` OK (20 tests: outreach + opportunites + humanizer), `node --check scripts/freelance-opportunities.js` OK, `node --check scripts/outreach.js` OK, `git diff --check` OK. Scan reel automatique limite a 10 sources OK: 566 opportunites brutes extraites, 20 candidates gardees dans `scripts/freelance-opportunities-report.json`; Upwork retourne HTTP 403 sur les pages publiques, les autres sources testees repondent.
- Ajout du humanizer local pour les mails et messages: `scripts/message-humanizer.js`, utilise par `scripts/outreach.js` et `scripts/freelance-opportunities.js`; test dedie `scripts/message-humanizer.test.js`.
- Ajout des rapports de session sur les workflows `daily-outreach.yml` et `freelance-opportunities.yml`: generation markdown + JSON via `scripts/workflow-session-report.js`, commit automatique des fichiers `scripts/workflow-session-reports/*-latest.*`, et tests dedies `scripts/workflow-session-report.test.js`.
- Integration du CV `CVRAYAN_yeonin.pdf` dans le scoring/recherche freelance: le profil est maintenant traite comme full-stack / platform web / DevOps, avec priorite aux missions API, SaaS/admin, paiements, automation, Docker/Kubernetes, CI/CD, VPS/cloud, DNS/SSL, maintenance et deploiement, en plus des refontes/sites vitrines. Scan reel apres ajustement CV: 18 sources, 663 opportunites brutes apres filtrage, 30 candidates retenues; les liens generiques de categorie/profil plateforme sont filtres.

### 2026-06-28

- Contrainte teletravail ajoutee au workflow plateformes freelance: les recherches par defaut commencent maintenant par des requetes remote/teletravail alignees full-stack / DevOps, et `FREELANCE_REQUIRE_REMOTE=true` est force dans `.github/workflows/freelance-opportunities.yml`.
- `scripts/freelance-opportunities.js` enrichit chaque mission avec `remoteOnly`, `remoteStatus` et `remoteReason`; les mentions `sur site`, `presentiel`, `hybride`, `on-site`, `in office`, `local candidates` ou `relocation` excluent la mission. Une simple recherche contenant `remote` ne suffit plus: la mission doit le mentionner, ou venir d'une plateforme garantie remote-only.
- RemoteOK est ajoute au catalogue automatique comme plateforme remote-only; Upwork et We Work Remotely restent optionnels mais sortent du catalogue par defaut a cause des HTTP 403 publics.
- Verification: `npm test` dans `scripts/` OK (28 tests), avec tests dedies pour le classement remote, les recherches remote par defaut et le filtrage du rapport.
- Correction apres essai Claude Cowork: l'extracteur filtre maintenant les vraies URLs de mission par plateforme pour exclure pages de navigation, profils freelances et liens externes; la meta-description globale de PeoplePerHour n'est plus injectee dans chaque offre, ce qui evite de scorer des postes type assistant/receptionist.
- Les brouillons `proposalDraft` passent en anglais pour PeoplePerHour/Freelancer/RemoteOK/Upwork/We Work Remotely, avec un angle adapte full-stack, MERN, DevOps, API/paiement ou e-commerce. Le fichier `scripts/freelance-valid-offers.*` contient maintenant seulement les missions propres disponibles apres filtrage, pas un quota artificiel de 30.
- Ajout de `scripts/freelance-contact-queue.js`: le script lit les offres propres, scanne les pages pour emails publics, `mailto:` et numeros internationaux, puis genere `scripts/freelance-contact-queue.{json,md}` avec messages humanises. L'envoi reel est bloque par defaut et exige `approved: true` par contact + `FREELANCE_CONTACT_SEND_APPROVED=true` + credentials Gmail, afin d'eviter un envoi de masse non valide.
- Run reel contact queue du 2026-06-28: 20 offres scannees, 0 email public, 0 telephone public, 20 offres sans contact public; aucun email envoye.

### 2026-08-09

- Audit complet livré (`FULL-AUDIT-REPORT.md`, note 49/100) + feuille de route (`ACTION-PLAN.md`). Priorités : P0 assainir les preuves, P1 fondations SEO/i18n/sécurité, P2 repositionnement Engineering/Studio, P3 SEO local + perf.
- P0-2 copy destructrice de confiance corrigée : note maintenance « revenu récurrent » remplacée par un cadrage client (Pricing.tsx FR+EN), « Moins d'avis inventés » -> « Moins de promesses » (Testimonials.tsx), « Ces pages servent le SEO » -> vérification avant démarrage (ServiceSeoPage.tsx FR+EN), titre Tarifs « pensées pour vendre sans se disperser » -> « pensées pour les petites entreprises » avec description orientée périmètre/engagement.
- P0-3 finition linguistique : accents restaurés dans Hero.tsx (H1 « prête à vendre »), Pricing.tsx (3 offres + maintenance), Services.tsx, service-seo.js (pages coût + checklist), pricing-leads.js, layout.tsx (keywords). Badge « Refonte » du hero localisé via `t.badge` (« Redesign » sur /en). Lien footer « CGV » -> "Terms of sale" sur /en. Calques EN corrigés ("Local SEO set" -> "Local SEO in place", "Obvious contact" -> "Easy to contact").
- Fix build : `.eslintrc.json` complété avec `ignorePatterns: ["out/", "output/", ".next/"]` — les doublons Finder de `out/` faisaient échouer `next build` (2 erreurs `react/no-find-dom-node` dans du vendor minifié).
- Vérification : `npx tsc --noEmit` exit 0 ; `cd scripts && npm test` 40/40 ; `git diff --check` OK ; lint source propre ; validation runtime de `pricing-leads.js` et `service-seo.js` (require + labels accentués). `npm run build` complet : très long (>10 min) et tué silencieusement en tâche de fond par l'outillage — relancé via nohup, résultat à confirmer avant déploiement.
- Constat process : les commandes lancées après `cd scripts` gardent ce cwd pour les appels suivants — plusieurs greps/builds ont échoué en silence à cause de ça. Toujours préfixer par `cd` absolu.
- Reste (P1, validé par l'utilisateur) : origine canonique www partout, `lang` dynamique sur /en, x-default, OG/Twitter localisés, sitemap sans URL redirigée ni route legacy cassée, 404 sur locales inconnues, navigation globale des pages secondaires, accessibilité menu/modal/cibles, upgrade Next 14.2.5 + headers sécurité.
- P1 fondations SEO/i18n exécuté le même jour (commit séparé) :
  - Origine canonique : `baseUrlFallback` et `NEXT_PUBLIC_SITE_URL` (.env.local + .env.example) passés en `https://www.rayanstudios.com`. Toutes les URLs dérivées (canonical, hreflang, sitemap, OG, JSON-LD) suivent via `getSiteUrl()`. **Action hébergeur restante : env var + redirection apex->www permanente (308).**
  - `lang` serveur : restructuration en route groups. `src/app/(localized)/[locale]/` porte `<html lang={locale}>` (layout racine propre), `src/app/(default)/` (redirect racine, pages légales, /site/*) porte `lang="fr"`. Métadonnées/fonts/GA/CookieConsent partagés via `src/app/_shared/root.tsx`. Ancien `src/app/layout.tsx` supprimé.
  - 404 : `dynamicParams = false` sur `[locale]` -> `/de`, `/foo`, `/llms.txt` répondent 404 (avant : redirect vers /en). Effet de bord assumé : `/FR` majuscule ne redirige plus, 404.
  - Route legacy `/a-propos-methodologie-preuves` : page redirect supprimée, remplacée par un redirect `next.config.mjs` (`permanent: true`) -> 308 avec en-tête `Location` valide (le `redirect()` RSC statique perdait le Location).
  - Sitemap : racine redirigée et route legacy retirées ; hreflang + `x-default` sur /fr et /en ; `lastmod` par défaut = date de build ; `NEXT_PUBLIC_SITE_LAST_MODIFIED` passé à 2026-08-09.
  - Canonical : défaut `canonical: "/"` retiré du layout racine (les pages légales n'héritent plus du canonical accueil) ; canonical + meta description propres sur /cgv, /mentions-legales, /politique-confidentialite ; title CGV -> « Conditions générales de vente ».
  - Homepage : title sans double marque (template ajoute « | Rayan Studio »), OG/Twitter localisés (og:locale `en_US` sur /en, og:url par page, titres/descriptions par langue), `x-default` dans les alternates. Calque EN « Perception diagnosis » -> "First-impression audit".
  - Vérification P1 sur build production réel (`next build` + `next start` + curl) : lang fr/en/cgv corrects, canonical www, og:locale/og:url par locale, hreflang + x-default dans le head et le sitemap, 308 avec Location, 404 sur locales inconnues, `tsc` 0, `next lint` 0, `git diff --check` OK.
  - Piège outillage : `next build` lancé via le wrapper de tâche de fond de l'outil meurt silencieusement (0 octet de log) et deux builds concurrents se corrompent mutuellement (`ENOENT` sur rename dans `.next/`). Lancer via `nohup npx next build > log &` et attendre le PID. Les erreurs `tsc` sur `.next/types` après déplacement de routes sont du cache stale : `rm -rf .next` avant de conclure.
- Suite P1 (navigation, accessibilité, JSON-LD, sécurité) exécutée dans la foulée sur la branche `audit-p0-p1` (PR #4) :
  - Navigation globale : `Navbar` + `Footer` ajoutés sur ServiceSeoPage, LocalSeoLanding (70 pages locales), page À propos et les 3 pages légales, avec `id="main-content"` sur chaque `<main>`. CTA réparés via `secondaryHref` dans `service-seo.js` (« Voir la checklist » -> page checklist, « Voir le coût » -> page coût, « Voir la méthode » -> À propos ; fallback `#tarifs`).
  - Accessibilité : menu mobile avec Échap, focus trap Tab/Shift+Tab, focus initial et restauration sur le bouton, backdrop passé sous la barre (header `z-[80]`, backdrop `z-[-1]` dans son contexte) pour garder le bouton fermer cliquable, cible 44px, aria-label localisés, `aria-controls`. Modal tarifs : focus initial sur Fermer, restauration au déclencheur, bouton 44px. Skip link global (`.skip-link` dans globals.css, lien dans `RootBody`). Champs `Input`/`Textarea` à 16px (`text-base`) contre le zoom iOS. `autocomplete` (given-name/email/url) sur Contact et modal tarifs. `role="status"`/`role="alert"` sur les messages de succès/erreur des deux formulaires.
  - Contraste : `text-[#d94f2b]` -> `text-[#c2461f]` (~4,6:1 sur crème) et `text-[#8a7d6f]` -> `text-[#6f6355]` partout (43 + 16 occurrences). Les aplats/bordures/ombres corail `#d94f2b` inchangés — seule la couleur de texte a bougé.
  - JSON-LD homepage : `LocalBusiness` sans adresse supprimé, WhatsApp déplacé de `sameAs` vers `contactPoint`, ajout `Person` (fondateur), `WebSite`, `WebPage` avec `inLanguage`, entités reliées par `@id`.
  - Sécurité : headers globaux via `next.config.mjs` (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, CSP en **Report-Only** — à observer avant passage en bloquant). Next upgradé `14.2.5` -> `^14.2.35` (corrige GHSA-f82v-jwr5-mffw et la série 14.x). `npm audit` (registre npmjs ; le miroir npmmirror ne supporte pas l'audit) : 3 high restants (nanoid/postcss transitifs de next + advisories 14.x tardifs) corrigés uniquement par Next 15/16 — migration majeure = chantier séparé à décider.
  - Vérification : build 95/95 pages, `tsc` 0, `next lint` 0, 40/40 tests scripts, smoke test `next start` : headers présents, navbar/footer sur toutes les pages secondaires, skip link rendu, CTA checklist correct, 200/404 conformes.
- Batch consentement/perf/SEO local (même branche, commit suivant) :
  - GA chargé **uniquement après consentement** : nouveaux `AnalyticsLoader.tsx` (monte gtag si localStorage `accepted` ou événement `rs-consent-granted`) et `ManageCookiesButton.tsx` (footer, rouvre la bannière via `rs-open-consent`). `RootBody` ne contient plus de script GA inline. Les événements trackés avant consentement sont silencieusement ignorés (`trackEvent` no-op sans `window.gtag`).
  - Animations : `Reveal` 0,75s -> 0,4s, opacité initiale 0,2 (plus de sections invisibles après scroll rapide), seuil 0,2, y 14. Boucles infinies supprimées : indicateur « Explorer » du hero et carte flottante ProblemSolution rendus statiques. `SoapBubbles.tsx` (mort) supprimé.
  - Assets : PNG réalisations redimensionnés 1600px en place via `sips` (8,3 Mo -> 3,3 Mo ; sips ne sait pas encoder WebP, conversion AVIF/WebP source reste à faire avec sharp si besoin). `stampeo.png` (non référencé) et `hero/blue-atmosphere.mp4` (836 Ko, non référencé) supprimés.
  - SEO local : les 70 pages `/site/{secteur}/{ville}` passent en `robots: noindex, follow` et sortent du sitemap (15 URLs restantes). Décision réversible documentée en commentaire dans le template et `sitemap.ts` — conforme à la reco audit tant que le contenu n'est pas réellement distinct par ville.
  - Vérification : build vert, smoke test — zéro `googletagmanager` dans le HTML initial, sitemap sans `/site/`, `noindex, follow` rendu sur page locale, lien « Gérer les cookies » présent, lint 0, 40/40 tests.
- P2 identité/offres (décisions utilisateur : site 100 % studio clients, PAS de parcours recruteur — il a un portfolio séparé ; remote uniquement) :
  - Matières réelles extraites du portfolio `portfolio-rayan-sekkat.vercel.app` : ingénieur full-stack 5+ ans, ex-STMicroelectronics (DevOps 2024) et UNYC (2020-2023), Master EPSI, basé à Séoul, FR natif / EN C1 / KO notions, LinkedIn `linkedin.com/in/rayan-sekkat-3911a9294`. Pick4Me, Pont Factur-X et GoodCall = ses produits réels en production.
  - `brand.ts` : ajout `linkedinUrl` + `portfolioUrl`.
  - À propos : section « Autorité externe & cohérence » remplacée par « Qui réalise le travail ? » (bio réelle, langues, liens Profil technique/LinkedIn/WhatsApp/email).
  - Hero : ligne solo -> « Studio indépendant de Rayan Sekkat, ingénieur full-stack ».
  - Showcase : badges `segment` (jargon interne « CHR ») remplacés par statuts honnêtes — Pick4Me/DocExtract/Factur-X « Produit du studio — en production », Manteigaria « Concept — refonte non commandée ». Designations « Référence d'exécution » clarifiées. **DocExtract étiqueté « Produit du studio » par déduction (absent du portfolio, pas d'attribution publique sur getdocextract.com) — à faire corriger par Rayan si faux.**
  - Tarifs : périmètre précisé (Express : 1 page/4 sections, 2 révisions, 1-2 sem ; Refonte Pro : 5 pages, migration/redirections, 2-3 sem) + bloc « Valable pour toutes les offres » (propriété client totale, coûts externes sans marge, prix HT + devis écrit, Séoul/remote compatible France). **Valeurs proposées par Claude, non corrigées explicitement par Rayan — à valider à la relecture de la PR.**
  - Footer : liens « Profil technique » + LinkedIn. JSON-LD Person : `jobTitle` + `sameAs`.
  - Confirmations utilisateur reçues ensuite : DocExtract **est** un produit du studio (étiquette validée) ; GoodCall ajouté au showcase (capture goodcall.gg via navigateur, badge « Produit du studio — en production », position 2 pour préserver le test « premier projet = Pick4Me »). Périmètre des offres explicité à l'utilisateur, pas de correction demandée à ce stade.
  - Toujours manquant : statut légal (SIREN/adresse) pour compléter les mentions légales ; témoignages clients attribués (aucun affiché — rien d'inventé).
- P3 perf (même branche) :
  - Hero et Navbar rendus **statiques au SSR** : suppression des variants framer-motion d'entrée (le HTML serveur contenait `opacity:0` inline -> contenu invisible jusqu'à hydratation + animation, cause principale du LCP mobile 4,7 s de l'audit). Hero n'importe plus framer-motion du tout. Micro-animations par item de Services supprimées. Le menu mobile (AnimatePresence) et les hovers restent.
  - `.cv-auto` (content-visibility: auto + contain-intrinsic-size 900px) appliqué aux 8 sections sous le fold de la homepage.
  - `WebVitalsReporter.tsx` : `useReportWebVitals` -> event GA `web_vitals` (LCP/CLS/INP/FCP/TTFB + rating). Ne part que si consentement (trackEvent no-op sans gtag). Donne enfin des Core Web Vitals terrain.
  - Mesure Lighthouse locale (localhost non throttlé, `npx lighthouse --preset=perf` mobile) avant/après : score 95 -> 99, TBT 182 -> 57 ms, LCP 1933 -> 1764 ms, CLS stable 0,022. Le gain réel attendu en prod throttlée est surtout sur le LCP (paint SSR immédiat).
  - Reste 1 `opacity:0` SSR : TextRotate du Showcase, sous le fold + cv-auto, sans impact LCP.
  - P3 non couvert (bloqué ou décision) : enrichissement réel des 70 pages locales (contenu distinct par ville), témoignages externes, raccourcissement agressif de la homepage mobile (-25-35 % = choix design à valider visuellement).
- P3 suite (décisions utilisateur : 0 client réel -> aucun témoignage ; raccourcir mobile ; enrichir pages locales) :
  - **0 client, cohérence totale** : Testimonials réécrit — « Retours synthétisés »/« Les retours les plus fréquents » (retours inexistants) -> eyebrow « Engagements », cartes reformulées en engagements de conception, et phrase de transparence assumée : studio jeune côté clients, engagements mesurables plutôt que témoignages, premiers cas documentés publiés avec accord. FAQ « Avec quels types de commerces travaillez-vous ? » -> « À quels types de commerces le studio s'adresse-t-il ? » (HomePage JSON-LD + Faq.tsx).
  - **Pages locales enrichies puis réindexées** : `local-seo-content.js` — quartiers réels par ville (`districts`, 4 par ville, vérifiables : Le Marais/la Presqu'île/le Vieux-Port…), `districtsLine`, meta description avec quartiers, et `SECTOR_FAQ_BUILDERS` (3 Q/R par secteur, ville+quartiers injectés dans les réponses -> contenu distinct par combinaison, ~371 mots vs ~213 avant). `LocalSeoLanding` : breadcrumb visible + BreadcrumbList/FAQPage JSON-LD, labels -> vrais H2, section FAQ, maillage interne (9 autres villes du secteur + 6 autres secteurs de la ville + 3 services) — fin des 70 pages orphelines. `noindex` retiré, pages réintégrées au sitemap (85 URLs). Les patterns grammaticaux quartiers utilisent « un quartier comme X, Y ou Z » (compatible articles variés).
  - **Mobile raccourci (~-1 800 px estimés)** : hero — grille technique + 3 mini-cards masquées sous `sm` ; Tarifs — « Ce qui est inclus » replié dans un `<details>` natif sur mobile (liste complète dès `sm`) ; Contact — bloc « Ce que je regarde d'abord » masqué sur mobile (le livrable reste) ; cartes Engagements sans min-height mobile. Mesure exacte 390px non obtenue (le pool navigateur ruflo fixe le viewport à 756px, iframe bloquée) — estimation par éléments retirés. Coupes plus agressives (sections entières) = à valider visuellement avec l'utilisateur.
  - Vérification : build 95/95, tsc 0, lint 0, 40/40 tests, smoke : quartiers/FAQ/maillage/breadcrumb rendus sur /site/restaurant/lyon, 0 noindex, sitemap 85 URLs dont 70 locales.
- Corrections post-review PR #4 (review externe 8,5/10, REQUEST CHANGES — 6 tasks toutes appliquées) :
  - Révocation Analytics effective en session : `hasAnalyticsConsent()` + `CONSENT_KEY` centralisés dans `analytics.ts`, `trackEvent` vérifie le consentement à chaque appel, événement `rs-consent-revoked` émis au refus, `AnalyticsLoader` repasse `enabled=false`. L'event `cookie_consent: declined` supprimé (contradictoire : tracker un refus de tracking).
  - Modal tarifs : focus trap Tab/Shift+Tab ajouté (ref `modalRef` sur le dialog, cycle sur les focusables), aligné sur le comportement du menu mobile.
  - Skip-link localisé (`RootBody` accepte `locale`, EN via le layout localisé). x-default -> `/fr` (metadata + sitemap) au lieu de la racine 307. `eslint-config-next` aligné `^14.2.35`.
  - CI GitHub Actions créée : `.github/workflows/ci.yml` — npm ci, lint, tsc, tests scripts (avec leur propre `npm ci`), build (env `NEXT_PUBLIC_SITE_URL` www). Recommandation review non appliquée automatiquement : exiger la CI verte sur `main` (réglage GitHub côté utilisateur).
  - Titre + description PR #4 réécrits pour refléter le scope réel P0→P3.
  - Non traité (backlog assumé par la review) : pages légales EN, hausse des prix conseillée (790/1490/2500/59 — décision commerciale utilisateur), passage CSP en mode bloquant après observation.
- PR #4 mergée dans main (`60616b1`), branche supprimée. CI verte (verify 1m20 + Vercel). Actions hébergeur transmises à l'utilisateur (env vars www, redirect 308, Search Console).
- Nouvelle offre « Application sur mesure » (décision utilisateur, validée en local avant push) : 3e carte Services (grille 3 colonnes, titre « Trois offres, un objectif »), nouvelle paire service-seo `/fr/application-web-sur-mesure` + `/en/custom-web-application` (copy volontairement large : « toute tâche qui vous fait perdre du temps », faisabilité annoncée au diagnostic, honnêteté « si un outil existant fait mieux et moins cher, je vous le dis »), carte Tarifs « Sur mesure » élargie aux applications métier. Test `scripts/service-seo.test.js` mis à jour (listes de routes exactes). Retouches visuelles demandées après test local : badge hero « REFONTE » rentré dans le cadre (`right-3`, px-4, 11px — il était tronqué à droite par l'overflow), badge « Pensé TPE » supprimé des cartes Services (boutons Détails/CTA en 2 boutons égaux `flex-1`), label proof « Pensé TPE »/« Built for small business » -> « Fonctionnement »/« How it works ». **Directive de style utilisateur : plus aucun tiret cadratin « — » dans les textes du site (« ça fait trop AI ») — 39 occurrences remplacées par virgules/deux-points/parenthèses/points selon contexte. À respecter dans toute future copy.**
- **CI de prospection hebdomadaire (branche `prospection-v1`, GO utilisateur avec amendements)** : nouveau pipeline `scripts/prospection/` (Node, package scripts) + routes Next `/api/unsubscribe` et `/api/webhooks/resend`. Détails complets : `scripts/prospection/README.md`. Points clés :
  - Interdits permanents actés : pas de réécriture d'historique Git ni push forcé sans nouvelle autorisation ; `SEND_ENABLED=false` tant que la procédure d'activation du README n'est pas déroulée ; aucun envoi réel effectué pendant le développement.
  - Lot 0 : `daily-outreach` désactivé (`disabled_manually`, YAML intact), `contacted.json` retiré du HEAD (`git rm --cached`) + ignoré, copie locale `~/rayan-studio-archives/contacted-20260809.json` (SHA vérifié). Audit : seul fichier à PII prospects. Nettoyage de l'HISTORIQUE Git : plan présenté, non exécuté, autorisation dédiée requise.
  - Règle CLAUDE.md amendée par l'utilisateur : LLM autorisé uniquement sur données publiques minimisées (signaux structurés, courts extraits nettoyés, offre, URLs de preuve) — jamais email/nom de personne/adresse/ID prospect/page intégrale ; le nom d'entreprise lui-même reste local via placeholder. Provider OpenAI, modèle via `OPENAI_MODEL` obligatoire.
  - Garanties construites et testées (115 tests, service Postgres en CI pour les migrations) : identité multi-clés `business_identity_keys` avec fusion incertaine = fail closed ; suppression durable HMAC only ; dry-run = brouillons `DRAFT` jamais bloquants (index unique partiel sur les messages réels) ; envoi exactement-une-fois (réservation atomique, clé Resend stable réutilisée sur timeout, `POSSIBLY_SENT` terminal bloquant) ; SSRF guard complet IPv4/IPv6 avec re-validation par redirection ; robots.txt respecté ; désinscription GET=confirmation POST=effectif + one-click RFC 8058, jetons signés durables à secret dédié ; webhooks Resend signés (Svix) et idempotents (`email_provider_events`) ; plafond 20 borné en dur ; 8 politiques pays codées toutes désactivées, activation manuelle pays par pays (FR d'abord, CH quasi-opt-in signalé, QC/MA/TN off).
  - Workflow `weekly-prospection.yml` : mardi 09:17 Europe/Paris, dispatch avec dry_run défaut true, `SEND_ENABLED`/`ENABLED_COUNTRIES` = variables de dépôt jamais des inputs. Rapports agrégés sans PII.
  - Review externe round 1 (REQUEST CHANGES) : 3 bloquants confirmés et corrigés (commit 39e22c1) — prospects consommés par le dry-run (sélection ENRICHED + réutilisation d'audits <14j), email rattachable à la mauvaise entreprise (upsertContactSafely + trigger SQL migration 002), association Brave non vérifiée (verifyWebsiteMatch nom+ancrage local, sinon pas d'association ; display_name ajouté). Importants corrigés : source_url exacte du contact, course webhook (processed_at + réconciliation), reprise RESERVED (même clé, fenêtre 24h), timeout/backoff réels, critères refonte assainis (newestCopyrightYear, CMS non déclencheur), top-20 par confiance, Création Express hors V1 + Playwright reporté (documenté honnêtement), clamp fail-closed 0, pool concurrence 4, extraits sans adresse/CP/tél, corps 70-135 mots. Non traité assumé : épinglage IP anti-DNS-rebinding (mitigation partielle documentée). 120 tests.
  - Review round 2 (REQUEST CHANGES) : 2 bloquants corrigés (commit 7da791c) — la reprise des RESERVED est désormais soumise à TOUS les garde-fous (refus total si SEND_ENABLED!=true : l'arrêt d'urgence stoppe aussi les reprises ; garde-fous + suppression revérifiés par message, message non autorisé reste RESERVED) ; le contact conforme est persisté juste après l'audit et AVANT le passage ENRICHED (un échec LLM/garde-fou ne peut plus le perdre). Important : ligne d'audit `is_summary` (migration 003) portant les signaux fusionnés, seule rechargée à la réutilisation ; dry-run sans duplication de brouillons (draftsExisting) ; ingest ATTACH enrichit canonical_domain NULL (conflit = fail closed) ; title/meta retirés du payload LLM (signaux + URLs de preuve uniquement). DNS rebinding : reporté à l'avant-activation avec accord du reviewer. 123 tests, CI verte.
  - Actions restantes côté utilisateur : passer le repo en privé ; créer Neon + secrets/vars GitHub et Vercel ; sous-domaine `outreach.rayanstudios.com` (SPF/DKIM, DMARC p=none puis durcir) ; exécuter l'import legacy ; dérouler la procédure d'activation du README ; autorisation dédiée pour le nettoyage d'historique.
- **Décision commerciale utilisateur (conseil d'un ami, contre ma recommandation documentée) : retirer tous les prix affichés, accent sur devis gratuit sous 24h.** Branche `prix-sur-devis` : les 3 offres et la maintenance passent en « Devis gratuit sous 24h » / « Sur devis, selon le périmètre » ; libellé « Tarifs » -> « Offres » (nav + eyebrow) ; bloc commun -> « Devis gratuit, écrit et sans engagement, envoyé sous 24h » ; page SEO coût : fourchettes 700/1200 EUR remplacées par des formulations qualitatives, FAQ vitrine réorientée devis 24h ; CTA « Voir les tarifs » -> « Voir les offres ». `priceRange: "€€"` conservé dans le JSON-LD. L'ancre `#tarifs` et le slug de la page coût inchangés (pas de casse d'URLs). Si les leads chutent, la recommandation inverse (ré-afficher des planchers, éventuellement relevés à 790/1490) est documentée ci-dessus.

### 2026-08-04

- Alignement de l'outillage Claude Code sur le projet `goodcall`: ajout de `.claude/settings.json` (10 types de hooks, statusline, env `CLAUDE_FLOW_*`), `.claude/loop-engineering.md`, `.mcp.json` (serveur MCP `ruflo`), `.codex/hooks.json`, fusion de `.codex/config.toml` (shell environment policy + `mcp_servers.ruflo`), mise a jour de 10 helpers dans `.claude/helpers/` dont `ruflo-hook.cjs` qui etait absent, et ajout de 10 skills `source-command-agents-*` dans `.agents/skills/`. Les agents mobile-UX de goodcall, `.superpowers/` et `.stitch/` n'ont pas ete repris car specifiques a ce projet.
- Creation de `CLAUDE.md` a la racine: brief permanent d'invariants (produit, stack, sources de verite, commandes, acquis SEO/contact/tracking a ne pas casser, env vars, regles acquisition, regles de travail sur le worktree). Il pointe vers ce fichier pour le detail et l'historique.
- Correction d'une erreur de ce fichier: le honeypot du formulaire de contact est `companyWebsite` (`src/app/api/contact/route.ts:64`), pas `website`. `siteUrl` est un vrai champ visible optionnel. La liste des champs formulaire a ete completee avec les noms reels et le caractere requis/optionnel.
- Verification: `cd scripts && npm test` OK (40 tests, 0 echec), tous les JSON de config valides (`settings.json`, `.mcp.json`, `.codex/hooks.json`, `settings.local.json`), tous les chemins `helpers/*` references par les hooks existent, `statusline.cjs` et `hook-handler.cjs` s'executent en exit 0. Sauvegarde de l'ancienne config dans le scratchpad de session avant ecrasement.
- P0 credibilite: suppression des resultats chiffres inventes. L'utilisateur a confirme que les chiffres etaient faux. Il y en avait **7**, pas 3: `kpiBySector` dans `src/app/site/[sector]/[city]/page.tsx` donnait un chiffre par secteur (restaurant +28%, cafe +24 messages, hotel +41%, boulangerie +26%, patisserie +29%, bar +23%, commerce-local +25%), affiche sur les 70 pages locales sous le label **"Resultat observe"** (`LocalSeoLanding.tsx`). Le meme chiffre apparaissait donc sur les 10 villes d'un meme secteur.
- Correction appliquee: `kpiBySector` -> `objectiveBySector` avec des objectifs sans chiffre; label "Resultat observe" -> "Priorite secteur"; cle de donnees `kpi`/`proof` renommee en `objective` dans `local-seo-content.js` et `.d.ts` (renommage volontaire pour empecher qu'un chiffre soit reinjecte plus tard sous un label "preuve"). Section "Preuves" de `a-propos-methodologie-preuves` remplacee par "Ce que je mesure apres une refonte" (baseline avant lancement, actions suivies, Search Console sur la propriete du client, point a 30 jours). Ligne defensive "mur de faux portraits" retiree de `Testimonials.tsx`.
- Verification P0: `npx tsc --noEmit` exit 0; `cd scripts && npm test` 40/40; `git diff --check` OK; validation runtime de `buildLocalSeoContent` (cle `objective` presente, `proof` absente, aucun motif `+N %` / `+N messages` dans la sortie); grep de controle sans occurrence residuelle des 7 chiffres ni de la cle `kpi` dans `src/` et `scripts/`.
- `npm run build` complet non termine: tue plusieurs fois par timeout d'outil et par un lancement concurrent. Le type-check ayant ete valide separement via `tsc --noEmit`, la couverture est equivalente pour ce chantier, mais un `npm run build` de bout en bout reste a lancer avant deploiement.
- Reste a faire (P1 SEO technique, non commence): `<html lang="fr">` en dur dans `layout.tsx:123` sert du `lang=fr` sur `/en`; `openGraph.locale: "fr_FR"` global jamais surcharge par locale; badge "Refonte" en dur `Hero.tsx:155`; aria-label "Ouvrir le menu" non localise `Navbar.tsx:111`; `canonical: "/"` sur une URL de simple redirection; pas de `x-default`; `LocalBusiness` sans adresse physique (`addressCountry` seul) a remplacer par `ProfessionalService`; `NEXT_PUBLIC_SITE_URL` doit passer en `https://www.rayanstudios.com` **cote hebergeur** (la prod sert www, toutes les URLs derivees pointent vers le non-www).
- Hygiene repo constatee: `out/` contient trois copies (`_next/`, `_next 2/`, `_next 3/`, doublons Finder) et n'est pas exclu d'ESLint, d'ou 2 erreurs `react/no-find-dom-node` dans du vendor minifie sans rapport avec le code source.
- Non verifie: les hooks `.claude/settings.json` et le serveur MCP `ruflo` ne sont pas encore actifs dans cette session — ils ne se chargent qu'au demarrage de Claude Code, donc leur comportement reel reste a confirmer apres redemarrage. Aucun `npm run build` ni `npm run lint` lance: cette session n'a touche aucun fichier de `src/`.

### 2026-09-22

- Audit externe (ChatGPT) du site relu et trie en trois categories : verifie dans le code, recommandation commerciale, hypothese dependant du statut. Decisions utilisateur : **pas de tarif public** (memoire Claude `feedback-no-public-pricing`), **pas de preuve business inventee** (aucun client mesurable a ce jour, preuves = perimetre technique reel). Faux positifs de l'audit ecartes : honeypot deja accessible (`aria-hidden`, `tabIndex=-1`), schema Person + `sameAs` LinkedIn deja present. Roadmap actee : P0 legal + memoire projet (cette entree) ; P1 remonter « vous gardez le code, les donnees et les acces », FAQ « seul ou en equipe », process apres CTA, budget facultatif dans le formulaire projet (champ `budget` deja present cote API) ; P2 case studies avec faits existants uniquement ; SEO editorial et outils interactifs reportes.
- **P0 branche `fix/legal-pages`** :
  - Contenu legal centralise dans `src/content/legal.tsx` (FR/EN), rendu par `src/components/site/LegalDocument.tsx` via `CommercialPageShell` (les pages FR utilisaient encore `Navbar`/`Footer` legacy). Chemins dans `site-routes.ts` (`legalPath`, `LegalDocKey`) ; footers (`site-footer.tsx`, `Footer.tsx`), bandeau cookies et sitemap passent par ce helper.
  - CGV : perimetre passe de « creation et refonte de sites internet » a l'offre software complete ; clauses ajoutees sans nouveau chiffre commercial : recette, hebergement/donnees/services tiers, maintenance hors perimetre, confidentialite, open source/licences tierces.
  - Politique de confidentialite reecrite sur le code reel : champs exacts des deux formulaires (`validation.ts`), IP en memoire 10 min (rate limit), honeypot, GA charge uniquement apres acceptation (`AnalyticsLoader`), cle localStorage `rayan_cookie_consent_v1`, sous-traitants reels (Vercel, Brevo, Google, Resend, Neon, OpenAI), section prospection B2B alignee sur `scripts/prospection/README.md` (SIRENE + Brave, signaux minimises vers OpenAI, desinscription HMAC). Durees par finalite : contact sans suite 3 ans, client contrat + 10 ans comptable, IP 10 min, cookies GA 13 mois, donnees GA 14 mois max, prospection 3 ans max. `daily-outreach` (Google Places + Gmail) confirme `disabled_manually` via `gh workflow list` : non documente.
  - `AnalyticsLoader` : `cookie_expires` 13 mois ajoute au `gtag('config')` pour rendre vraie la duree annoncee.
  - EN : `/en/legal`, `/en/privacy`, `/en/terms` (`generateStaticParams` en `en` seul, `/fr/terms` -> 404), hreflang FR<->EN sur les six pages, sitemap en paires localisees.
  - Mentions legales : contenu FR inchange + traduction EN. Statut juridique, SIRET et adresse professionnelle absents du depot : **non inventes, a fournir par l'utilisateur**.
  - `CLAUDE.md` et ce Resume Executif reecrits sur le positionnement Product & Software Engineering ; structure `src/app` et commandes mises a jour ; acquisition : `weekly-prospection` actif, `daily-outreach` desactive.
  - Verification : `npm run typecheck`, `npm run lint`, `npm run check:copy`, `npm test` 144/144, `npm run build` 170 pages, `npm start` + curl : 200 sur les six pages, 404 sur `/fr/terms`, hreflang et canonical corrects, anciens textes absents, liens footer EN vers `/en/*`, sitemap 6 URLs legales, `cookie_expires` present dans les chunks.
  - Suite (meme jour, reponses utilisateur) : mentions legales completees avec les valeurs de pont-facturx.com/legal/mentions (Micro-entrepreneur, SIRET 980 099 766 00019, TVA non assujetti, siege « 8 allee du pre, 72190 Saint-Pavace » ; pont-facturx.com affiche encore l'adresse sans code postal ni ville, a corriger la-bas) ; choix cookies expire apres 6 mois (`saveConsent`/`readConsent` dans `analytics.ts`, cle `rayan_cookie_consent_v1_at`, choix anterieurs horodates a la premiere lecture, test ajoute) ; `HomePage.tsx` legacy supprime. 145 tests, build 170 pages, curl OK.
- **Prospection : decision de ne PAS reecrire** (2026-09-23, apres resume complet du pipeline `scripts/prospection/` et brainstorm). Constats : pipeline jamais active (cron echoue sur `DATABASE_URL manquant`, Neon jamais cree), **Resend interdit le cold email dans son AUP** (bloquant avant toute activation), bug confirme `crawl.js:59` (regex copyright prend la premiere annee, « © 2010-2026 » → 2010 → refonte a tort), `newestCopyrightYear` non transmis au LLM. Ordre retenu : (1) debloquer le parcours missions existant `freelance-opportunities` (l'utilisateur n'a jamais ouvert un rapport : blocage = distribution, pas selection ; 86/87 annonces rejetees par le filtre remote), (2) trancher le canal cold email (Resend exclu), (3) seulement ensuite pilote refonte 4 semaines sur un segment avec brouillons approuves a la main et 3 fixes cibles. Le web premium reste un parcours secondaire, pas a abandonner.
  - Sous-projet 1 livre (branche `feat/missions-report-email`) : statut remote `onsite_or_hybrid` scinde en `onsite` / `hybrid` ; `buildReport` ajoute `toVerify` (statuts `unknown` + `hybrid`, top 10 par score, avec brouillon) et `remoteRejected` (echantillon compact de 20 pour calibrer) ; `renderReportEmail` + `sendReportEmail` (Gmail, envoi seulement si candidates ou a verifier non vides, `no_credentials` sinon) ; workflow passe `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `FREELANCE_REPORT_TO`. TDD : 5 tests rouges puis verts, suite scripts 127/127. **A faire cote utilisateur : creer la variable de depot `FREELANCE_REPORT_TO`** (sinon envoi a `GMAIL_USER`) et verifier que les secrets Gmail du workflow outreach existent toujours.
  - Reste a faire / non verifie : **aucun job de purge n'existe pour la duree de 3 ans annoncee en prospection** (a creer avant activation `SEND_ENABLED`) ; retention GA4 verifiee sur capture utilisateur : evenements 2 mois, donnees utilisateur 14 mois, « Reinitialiser lors d'une nouvelle activite » active (recommandation : le desactiver pour que « 14 mois au maximum » soit strictement vrai, sinon preciser « a compter de la derniere visite » dans la politique). Prospection : l'utilisateur prevoit de revoir le script ; integrer la purge 3 ans a cette revision.

### 2026-10-03

- Audit design/UX du site en production (Cowork), puis corrections rapides sur la branche `fix/audit-quick-wins` (depuis `main`). Decisions utilisateur : **pas de photo** du fondateur, **H1 actuel conserve**, **voix « nous » conservee**.
- Libelles FR sans anglais : menu `Réalisations` / `Ressources` (URLs `/work` et `/insights` inchangees), groupes du mega menu (CONCEVOIR, OPTIMISER, EXPLOITER, PROJETS PHARES, EXPLORER, OUTILS & MODÈLES, À LA UNE), bandeau d'expertise, etapes de methode (Découvrir, Concevoir, Construire, Lancer, Améliorer) sur l'accueil et `/studio/methode`, eyebrow `Ressources`, categorie `Templates` affichee `Modèles` en FR (slug inchange). EN inchange.
- Contraste : nouveau token `--rs-accent-fg` (couleur d'accent utilisee en texte), `#8a88f2` dans `.rs-theme-dark` (6,5:1 sur fond sombre) ; toutes les classes `text-rs-accent` passees en `text-rs-accent-fg`. `--rs-accent` reste `#5957d9` pour les fonds (hover des boutons, texte clair 5,2:1).
- SEO : titre de l'accueil avec la marque (`... | Rayan Studio`, via `BRAND.name`) ; H2 `sr-only` pour les sections Réalisations et Services de l'accueil.
- 404 personnalisee : `src/app/global-not-found.tsx` (flag `experimental.globalNotFound`, necessaire avec plusieurs root layouts) + `src/app/(default)/not-found.tsx` pour les `notFound()` des landings locales ; contenu partage `src/components/site/not-found-content.tsx` (FR + lien EN, rendu statique donc locale non detectee).
- Verification (copie du depot dans un conteneur Linux, polices Google mockees car inaccessibles) : `npm run lint`, `npm run typecheck`, `npm run check:copy`, `npm test` 145/145, `npm run build` 170 pages, `next start` + curl : 200 sur `/fr`, `/en`, `/site/restaurant/paris`, 404 avec la nouvelle page sur `/fr/studio/rayan`, `/en/xyz`, `/site/restaurant/nowhere` ; Playwright : contrastes des liens d'accent >= 4,5:1 sur l'accueil, captures 404 desktop/mobile.
- Non verifie : rendu avec les vraies polices, page 404 en production. A noter : `package-lock.json` resout 247 paquets via `registry.npmmirror.com` (installation tres lente ou bloquee hors de Chine), a regenerer sur `registry.npmjs.org`.
- Echelle des titres et espacements reduite (~20 %, decision utilisateur du 2026-10-03 apres comparaison : son Chrome affichait la prod a 80 % de zoom, ce qui expliquait l'ecart percu avec le local). Texte courant (16 px), menu et boutons inchanges. H1 accueil 72 -> 56 px (`lg:text-[3.5rem]`), chaque titre `md:text-*` descend d'un cran avec la base mobile correspondante, `--rs-section-space` `clamp(4.5rem, 8vw, 7.25rem)` (au lieu de 5/9/9rem), bandeaux de haut de page `pt-28 md:pt-32`, min-height des chapitres de l'accueil 76/64/56svh (au lieu de 100/88/82). Composants legacy `src/components/site/*` (hors LocalSeoLanding, LegalDocument, not-found-content) non modifies.
- Reste de l'audit (non traite) : visuels de projets (captures marketing basse resolution, illisibles sur mobile, en double sur l'accueil, mention « n°1 » sur la capture Pick4Me), resultats et liens produits dans les etudes de cas, fusion Services/Offres, menu des landings locales.

### 2026-10-04

- Branche `feat/project-visuals` (depuis `main`, puis `main` fusionne apres le merge de la PR #15) : visuels Pont Factur-X et GoodCall remplaces par des captures de leurs sites actuels (nouvelles DA), en WebP 2400 px de large captures a 2x (`public/realisations/pont-facturx.webp`, `pont-facturx-format.webp`, `pont-facturx-conversion.webp`, `goodcall.webp`, `goodcall-classements.webp`). Anciens `pont-facturx.png` et `goodcall.png` supprimes ; references mises a jour aussi dans le composant legacy inutilise `Showcase.tsx`.
- Galeries des etudes de cas : images distinctes au lieu de la meme image repetee (PFX : facture PDF + XML embarque, puis conversion ; GoodCall : ecran des classements).
- Nouveau champ optionnel `links` sur `ProjectRecord`, affiche sous le resume dans `CaseStudyHero` (liens externes `noopener`). PFX : site ; GoodCall : site, App Store, Google Play.
- Resultats et resumes enrichis uniquement avec des faits lus sur les sites le 2026-10-04 : PFX (conversion generalement < 15 s, PDF/A-3 + XML CII, avoirs lies, API REST OpenAPI 3.0 cles test/prod, hebergement France, TLS 1.3) ; GoodCall (apps iOS/Android publiees, 6 langues, bareme +10/+15 sans mise ni cote, classements monde/region/saison). Non repris volontairement : le compteur public « factures converties » de PFX (evolue) et la validation EN 16931 que le site decrit comme « en cours de renforcement ».
- Verification : typecheck, lint, check:copy, 145 tests, build 170 pages, `next start` + Playwright sur `/fr/work/pont-facturx`, `/fr/work/goodcall` et l'accueil.
- Reponses utilisateur : PFX 2025, GoodCall juillet 2026, Pick4Me avril 2026 (champ `year` renseigne : 2025 / 2026 / 2026) ; aucune metrique publiable ; aucun projet client citable.
- Pick4Me : nouvelle capture du site pick4me.be (`pick4me.webp`, ancien `pick4me.png` supprime), prise en masquant le badge « L'application n°1 de livraison locale » (affirmation non prouvee, toujours presente sur pick4me.be) ; liens site, App Store et Google Play.
- GoodCall passe de `tone: "energy"` (image pleine largeur, prevue pour l'ancien visuel tres panoramique) a `tone: "light"` : la nouvelle capture 16:9 occupait presque tout l'ecran ; elle s'affiche maintenant en deux colonnes comme Pick4Me et Pont Factur-X (761 x 428 px sur l'accueil a 1440 px, au lieu de pleine largeur).

### 2026-10-12

- Branche `feat/cra-offer` (depuis `main` `cb2d83a`) : offre **Cyber Resilience Act** pour tester la demande. Cible : CTO et responsables firmware de PME francaises d'objets connectes (10 a 200 personnes), bureaux d'etudes embarques en partenaires. Copy, sources reglementaires et guide d'entretiens dans le Claude Doc « Offre CRA ».
- Decisions utilisateur : **aucun prix affiche** (diagnostic a prix fixe annonce apres l'echange de 30 min, veille sur devis) ; header et footer minimaux, **aucun lien vers les offres web du studio** ; STMicroelectronics nomme factuellement (mission 2024, pas de « partenariat ») ; delai de veille « prise en compte sous 4 h ouvrees, lundi-vendredi, 9 h-18 h heure de Paris », absences annoncees ; outils cites : Syft, Trivy, Dependency-Track, OSV-Scanner ; RC Pro en devis, donc **rien sur l'assurance** ; duree du diagnostic non annoncee ; offre SaaS future non montree. Jamais de « conformite garantie » ni de certification : le fabricant reste responsable de sa declaration UE de conformite.
- Faits reglementaires (reglement (UE) 2024/2847) : declaration depuis le 11/09/2026 via la plateforme unique ENISA (ANSSI = CSIRT coordinateur FR) ; vulnerabilite exploitee 24 h / 72 h / rapport final 14 jours apres le correctif ; incident grave 24 h / 72 h / un mois ; art. 69 §3 : produits mis sur le marche avant le 11/12/2027 aussi concernes ; **art. 64 §10 : micro et petites entreprises exemptees d'amende uniquement pour un retard sur l'alerte de 24 h** ; plafonds 15 M€ / 2,5 %.
- Code :
  - Page FR seule `/fr/cyber-resilience-act` (`src/app/(localized)/[locale]/cyber-resilience-act/page.tsx`, `generateStaticParams` = `fr`, `/en/...` en 404), contenu dans `src/content/cra.ts`, rendu `src/components/cra/cra-page.tsx`. JSON-LD `Service` + `FAQPage`. Chemin via `craPath()` / `hasCraPage()` dans `site-routes.ts`.
  - CTA « Reserver un diagnostic » = `ContactForm` existant avec nouveau prop `initialSubject` (sujet prerempli « Diagnostic CRA »), donc pas de changement de politique de confidentialite.
  - Carte « Securite & conformite CRA » en FR : groupe EXPLOITER du menu (et donc du footer), accueil (groupe web), `/fr/services`.
  - Insights : publication par langue (`availableLocales`, `getInsightsForLocale`, `isInsightAvailable`) et CTA par article (`cta`). Article `cra-reporting-checklist` publie en FR seul (`/fr/insights/checklists/cra-declarer-faille-24h`), traduction EN prete mais non routee (slug EN `null` dans `slugs.ts`).
  - SEO : `buildLocalizedMetadata` accepte `alternatePath` et n'emet que les hreflang existants ; sitemap `singleLocale()` pour les pages FR seules.
  - Tests : `cra-page.test.tsx` (page autonome, CTA, sujet prerempli, copy sans promesse ni prix ni tiret cadratin, exemption precise), `e2e/cra.spec.ts`, routes et axe etendus aux deux pages FR.
- Verification (copie Linux) : typecheck, lint, check:copy, vitest 153/153, build 172 pages, Playwright cra/accessibility/routes 70/70 (fix axe : tableau des echeances sans wrapper `overflow-x-auto`), captures desktop et mobile relues.
- Non verifie / a faire : PDF de la check-list contre email (Brevo) avec mise a jour de la politique de confidentialite ; article 2 « SBOM firmware C/C++ » apres test sur un projet STM32Cube ; version EN ; entretiens responsables firmware ; RC Pro. Constat preexistant : `body.scrollWidth` depasse la largeur d'ecran sur toutes les pages (`documentElement` non, pas de scroll visible).

### 2026-10-13

- Version anglaise de l'offre CRA ajoutee sur la meme branche `feat/cra-offer` (decision utilisateur : dans cette PR). `/en/cyber-resilience-act` et `/en/insights/checklists/cra-24-hour-vulnerability-reporting-checklist` publies ; carte « Security & CRA compliance » dans le menu, le footer, l'accueil et `/en/services` ; hreflang FR/EN et sitemap en paire.
- `src/content/cra.ts` : type `CraPageContent`, `CRA_CONTENT.fr/en`, `getCraPage(locale)` ; libelles d'interface (`ui`) sortis du composant. `craPath(locale)` remplace `hasCraPage` (supprime). Header : lien FR/EN vers la meme page dans l'autre langue (seul lien sortant hors check-list et pages legales) ; bouton du header masque sous `sm` (header non sticky, CTA du hero juste en dessous). Sujet prerempli EN : « CRA assessment ».
- Copy EN : meme structure que le FR (test de forme), « In English or French » au lieu de « En français » ; intervenant : « works remotely for clients in France and Belgium, in French or English » (**a confirmer par Rayan**) ; CSIRT : « coordinator CSIRT of the Member State where the manufacturer is established (ANSSI in France) ».
- Correctif : titre `... | Rayan Studio | Rayan Studio` sur la page CRA (le template du layout ajoute deja la marque).
- `availableLocales` conserve (plus aucun article FR seul aujourd'hui, utile pour l'article 2 SBOM), teste sur un enregistrement synthetique.
- Verification : typecheck, lint, check:copy, vitest 158/158, build 174 pages, Playwright complet (build avec `NEXT_PUBLIC_GA_ID=G-TEST`, sinon les tests du bandeau cookies echouent), captures EN desktop et header mobile FR/EN.

### 2026-10-30

- Nouveau service **IA générative en entreprise** (cle `ai`, `src/content/services/ai.ts`) : `/fr/services/ia-generative-entreprise`, `/en/services/generative-ai-business`. Perimetre valide par Rayan : choix et deploiement de Claude, ChatGPT ou Microsoft 365 Copilot (espace entreprise, SSO, droits, connecteurs), assistants sur mesure via API sur les documents du client (RAG), charte d'usage et RGPD, formation des equipes.
- **Aucune reference client** sur ce type de deploiement (reponse de Rayan) : preuves = DocExtract et Pont Factur-X, comme le service Automatisation & IA. Pas de promesse de conformite RGPD : validation juridique laissee au DPO ou juriste du client.
- Faits verifies le 2026-10-30 : offres entreprise Claude (SSO, SCIM, journaux d'audit, connecteurs, pas d'entrainement par defaut), ChatGPT Business (ex-Team) et Enterprise (pas d'entrainement par defaut, SSO), AI Act art. 4 modifie par le reglement (UE) 2026/1744 (Digital Omnibus, en vigueur le 27/07/2026) : obligation de moyens « prendre des mesures qui favorisent la maitrise de l'IA ». La copy reste generique (« aider leurs equipes a s'y former ») pour rester vraie.
- Ajoute au menu (groupe OPTIMISER), a l'accueil (groupe LOGICIEL), a `/services`, au sitemap (paire FR/EN) ; tests registre (7 services), site-routes et e2e routes mis a jour.
- Verification : typecheck, lint, check:copy, vitest 158/158, build 176 pages, Playwright complet, captures desktop et accueil relues.

### 2026-10-30 (refonte visuelle de l'accueil)

- Demande de Rayan apres comparaison avec feintersoft.fr : plus d'images sur l'accueil. Retenu : (1) hero anime, (2) visuels sur les services, (3) menu flottant. Ecarte volontairement : photos de banque ou generees par IA montrant des personnes (contraire a la regle « aucun portrait fictif » et au positionnement founder-led).
- **Hero** (`src/components/home/home-hero.tsx`, `hero-screen-wall.tsx`) : mur de vraies captures produits (Pick4Me, Pont Factur-X x3, GoodCall x2, DocExtract). Desktop : 3 colonnes inclinees qui defilent verticalement en sens inverse sur la moitie droite, masquees en fondu ; mobile/tablette : une rangee horizontale sous les CTA. Lueur animee `.hero-glow`. Pause au survol, aucune animation avec `prefers-reduced-motion`. Seule la premiere occurrence de chaque capture porte un alt, les copies de boucle sont `aria-hidden`. L'ancienne grille de 3 captures sous le hero est supprimee.
- **Services** (`services-overview.tsx`) : liste texte remplacee par 8 cartes illustrees (4 colonnes desktop, 2 rangees, hauteur sous un viewport comme l'exige le test de hierarchie e2e). Logiciel = captures des produits du studio ; IA generative, sites, DevOps et CRA = photos Unsplash dans `public/services/`.
- **Credits photos** (licence Unsplash : usage commercial libre, sans attribution obligatoire) : `ai.webp` = images.unsplash.com/photo-1757466762489-52fea38071ad, `web.webp` = photo-1525547719571-a2d4ac8945e2, `devops.webp` = photo-1695668548342-c0c1ad479aee, `cra.webp` = photo-1592659762303-90081d34b277. Recadrees en 1200x750 WebP.
- **Header** (`site-header.tsx`, `desktop-mega-menu.tsx`) : au defilement, la barre devient une pilule flottante floutee (`data-floating`), le mega menu s'ouvre en carte detachee dessous. Menu mobile ouvert : barre pleine largeur conservee (il s'ancre a `top-16`).
- Verification : typecheck, lint, check:copy, vitest 158/158, build 176 pages, Playwright complet 124/124 (build avec `NEXT_PUBLIC_GA_ID=G-TEST`), captures desktop 1440/1512 et mobile 390 relues (hero, pilule, mega menu, services).
- Non verifie : rendu avec les vraies polices Google (build cloud avec polices simulees), performance mesuree (Lighthouse) sur la prod.

### 2026-10-30 (pages interieures, nouveaux projets IA et DevOps)

- Demande de Rayan : etendre la banque d'images au reste du site (services, realisations, studio, ressources, demarrer un projet, contact), mettre en avant le devis, la reponse sous 24 h, les technos et l'IA (LLM), ajouter `ops-knowledge-agent` et des projets de mise en place de chaines de deploiement (GitLab CI, AWS).
- **Images** : uniquement Unsplash (licence commerciale libre, sans attribution). Ecartes : les visuels de static.wixstatic.com (assets de feintersoft, droits non cedes) et Wikimedia (attribution obligatoire, souvent CC BY-SA). Nouveaux fichiers `public/images/*.webp` (1600 px, q62) : `seoul-night` = photo-1785042362437-9dc9c8e91856, `code` = photo-1617040619263-41c5a9ca7521, `wireframe` = photo-1790861286837-3580e5c91683, `network-cubes` = photo-1639322537228-f710d846310a, `desk-night` = photo-1510519138101-570d1dca3d66, `devices` = photo-1610664921890-ebad05086414, `notebook` = photo-1516414447565-b14be0adf13e, `lines-blue` = photo-1644088379091-d574269d422f. Repartition centralisee dans `src/content/visuals.ts` (heros de pages et de services, cartes) ; couvertures des ressources dans `insight-card.tsx` (une image par article).
- **Schemas projets** (`public/realisations/ops-agent.webp`, `ci-cd-platform.webp`, `product-infra.webp`) : diagrammes simplifies rendus en HTML puis WebP, annonces comme tels dans l'alt (`projectImageAlt`).
- **Nouveaux projets** (`src/content/projects/`) : `ops-knowledge-agent` (kind `demo`, documents d'une entreprise fictive, chiffre « 9 questions sur 10 » repris du README du depot, eval non relancee), `ci-cd-platform` (kind `mission`, STMicroelectronics via Davidson Consulting 2024, faits du CV uniquement, aucun pourcentage), `product-infrastructure` (kind `product`, chaine de livraison des produits du studio). `ProjectKind` etendu a `demo` et `mission` ; libelles dans `src/components/work/project-labels.ts`.
- **Composants** : `ui/page-hero.tsx` (hero sombre avec photo), `ui/tech-chips.tsx`, `ui/tech-stack.tsx` + `src/content/stack.ts` (stack par familles, dont IA & LLM), `contact/contact-aside.tsx` (reponse sous 24 h ouvrees, etapes, devis gratuit, email/WhatsApp, stack). Pages refaites : index services (cartes illustrees + stack + CTA devis), pages service (hero photo + CTA « Demander un devis »), studio, ressources, fiches projets resumees, grille « Autres projets », demarrer un projet et contact (formulaire + aside). Navigation : groupe « IA & DEVOPS » dans Realisations, « Demander un devis » dans Studio > Contact.
- Correctif : les fiches projets resumees ont toujours un hero sombre, le header passe donc en `topTheme="dark"` sauf etude de cas a ton clair (`work/[slug]/page.tsx`).
- Promesse publique : « Reponse sous 24 h ouvrees » (du lundi au vendredi, horaires francais). Ne pas ecrire « 24 h » sans « ouvrees ».
- Verification : typecheck, lint, check:copy, vitest 161/161, build 182 pages (polices Google simulees via `NEXT_FONT_GOOGLE_MOCKED_RESPONSES`, fonts.googleapis.com bloque dans le cloud), Playwright complet 124/124 avec `NEXT_PUBLIC_GA_ID=G-TEST`, captures desktop pleine page des 11 pages modifiees et mobile 390 relues.
- A completer par Rayan : autres projets clients (aucun detail fourni, rien n'a ete invente).
- Non verifie : rendu avec les vraies polices, Lighthouse en prod, version EN relue a l'oeil (seulement testee).

### 2026-10-30 (logos de la stack, formulaires, offres)

- **Logos** : `src/content/tech-icons.ts` genere depuis simple-icons 16.36.0 (CC0, marques citees uniquement pour nommer les technos). Couleur de marque conservee sauf si elle est trop sombre ou trop claire pour l'un des deux themes (`currentColor`). Pas de logo officiel disponible pour AWS, OpenAI, Microsoft (Copilot Studio, Power Automate) et Playwright : icone generique lucide (`GENERIC_ICONS` dans `ui/tech-chips.tsx`). Copilot Studio ne doit pas recevoir le logo GitHub Copilot (autre produit). Pour une nouvelle techno : regenerer le fichier ou ajouter une icone generique.
- `TechStack` : groupes en cartes, variante `compact` supprimee (plus utilisee).
- **Demarrer un projet / Start a project / Contact** : nouveau `contact/contact-layout.tsx`. Formulaire dans une carte etiree a la hauteur du panneau lateral (grille 3/2), panneau `ContactAside` en une seule carte (reponse 24 h ouvrees, etapes, contact direct) sans la stack : les deux colonnes finissent a la meme hauteur, plus de grand vide sous le formulaire.
- **Offres** (`studio/offers-page.tsx`) : hero photo (`network-cubes`), cartes avec photo et titre en surimpression (`OFFER_PHOTOS` dans `visuals.ts`, meme ordre que `OFFERS_CONTENT`), liste « Peut inclure » en deux colonnes avec coches.
- Verification : typecheck, lint, check:copy, vitest 161/161, build 182 pages (polices simulees), Playwright 123/124 puis `project-form.spec.ts` relance seul 6/6 (echec intermittent sur le retry apres erreur simulee), captures desktop et mobile relues.

### 2026-10-30 (densite des pages realisations et services)

- Retour de Rayan : pages realisations trop espacees, zones vides (une carte seule a gauche, colonne droite vide).
- **Etudes de cas** (`work/case-study-page.tsx`) : meme ordre de sections (test conserve), rythme `py-12 md:py-16` au lieu de `--rs-section-space` par section. Defi et reponse cote a cote en cartes, capacites en cartes numerotees, Product & UX a gauche d'Engineering sur une bande teintee, technos avec logos, resultat en encadre accent, galerie sans repeter l'image du hero (2 colonnes si plusieurs images), CTA en ligne.
- **Grilles equilibrees** : `src/components/ui/balanced-grid.ts` (`BALANCED_GRID` = `lg:grid-cols-6` + `balancedSpan`). Reste de 2 cartes : la derniere rangee s'etale (span 3) ; reste de 1 : les 4 dernieres passent en 2x2. Utilise dans « Autres projets », index services, ressources, capacites des etudes de cas et cartes des fiches resumees. Les cartes larges passent en `lg:aspect-[2/1]`.
- **Preuves de service** (`service-proof.tsx`) : un seul projet = carte horizontale pleine largeur (image 7/12, texte 5/12) ; 3 projets = 3 colonnes.
- **Pages service** : besoin (colonne gauche collante + lien) a cote des cas d'usage en cartes, approche en 4 etapes numerotees, FAQ avec icone plus et carte « Une question qui n'est pas dans la liste ? » (photo du service, lien contact, ctaId `service_faq_contact`), nouveau ctaId `service_need_start_project`. Espacements `py-14 md:py-20`.
- Blocs projets de la page Realisations et « Autres projets » : `py-14 md:py-20`.
- Verification : typecheck, lint, check:copy, vitest 161/161, build 182 pages (polices simulees), Playwright complet 124/124, captures desktop relues (Pick4Me, Pont Factur-X, Realisations, service Applications, Services, Ressources, Ops Knowledge Agent).

### 2026-10-30 (audit design : fonds, espacements, boutons)

- Audit (mesure du fond tous les 40 px sur 20 pages) : 4 fonds clairs differents (#f4f4f1, #fff, #ecece7, teinte translucide), jusqu'a 11 bandes et 5 sections sombres sur l'accueil, projets en theme sombre ou clair selon `tone`, bande CTA sombre suivie d'un footer clair.
- **Regle adoptee (a respecter)** : un seul fond de page (`--rs-bg`, beige). Les sections se separent par `border-t`, la profondeur vient des cartes blanches. Le sombre est reserve au haut de page (`PageHero`, heros dedies) et a une seule section de l'accueil (`studio-intro`). Pas de bande sombre ni blanche pleine largeur ailleurs.
- **Fin de page** : `ui/closing-cta.tsx`, carte sombre arrondie avec `hero-glow` posee sur le fond clair (accueil, services, pages service, realisations, etudes de cas, fiches resumees, studio, offres). Formulaire CRA : meme principe (carte sombre).
- **Projets** : toutes les pages ont un haut sombre et un contenu clair, quel que soit `tone` ; header toujours `topTheme="dark"` sur `/work/[slug]`. `tone` ne sert plus qu'au cadrage des images. Page Realisations et accueil : blocs projets sur le meme fond, seul le cote de l'image alterne.
- **Stack** : cartes blanches sur fond clair, puces `inset` (fond de page) pour rester visibles.
- **Espacements** : `--rs-section-space` ramene a `clamp(3.5rem, 6vw, 5rem)` (proche de `py-14 md:py-20`). `.home-chapter-large` passe a 62svh pour garder la hierarchie de l'accueil (test e2e).
- **Boutons** : « Parler de votre projet » pour l'en-tete et les appels generaux, « Demander un devis » sur les pages service, l'index services et Offres (`OFFERS_CONTENT.ctaLabel`). Doublon « Demarrer un projet » retire du menu Studio > Contact (meme URL que « Demander un devis »).
- Verification : typecheck, lint, check:copy, vitest 161/161, build 182 pages (polices simulees), Playwright 124/124, mesure des fonds apres correction (2 bandes par page, 4 sur l'accueil), captures relues.
- Non verifie : typographie avec les vraies polices, mobile en detail.

### 2026-10-31 (mise en page article sur services et realisations)

- Demande de Rayan : sections sous le hero trop fades. 3 maquettes (icones, bento, editorial photo), puis 3 variantes du style editorial ; choix : **C3 « Sommaire & article »**.
- `src/components/article/` : `ArticleLayout` (grille `15rem` + colonne de lecture, sommaire collant desktop uniquement + carte photo avec lien), `ArticleToc` (client, IntersectionObserver, `aria-current="location"`), blocs `ArticleBlock` (titre numerote avec filet), `PullQuote` (filet violet, sous-chaine en couleur d'accent), `NumberedGrid` (2 colonnes, numeros en contour ; liste impaire = cellule CTA si `trailing`, sinon derniere ligne pleine largeur), `BigSteps` (grands chiffres en degrade), `NumberedList`. Classes `.num-outline` et `.num-gradient` dans `globals.css`.
- Pages service : besoin en citation, cas d'usage, approche, engineering + technos, projets, FAQ avec lien contact (meme ordre et memes `data-service-section`). Nouveaux ctaId : `service_aside_start_project`. La carte FAQ laterale est remplacee par une ligne « Une autre question ? ».
- Etudes de cas : apercu, puis article (defi en citation, reponse, construit, Product & UX, Engineering, technos, resultat) ; galerie, projet suivant et CTA en pleine largeur apres. Ordre `data-case-section` inchange. `capabilities-grid.tsx` et `engineering-section.tsx` supprimes (remplaces par `NumberedGrid`).
- Fiches resumees (Ops Agent, CI/CD, infrastructure) : meme article (contexte, mis en place, dans le detail, resultat, technologies) quand il y a un contenu ; DocExtract et Manteigaria gardent seulement les technos.
- Contenu : `problemHighlight` (services) et `challengeHighlight` (projets), sous-chaines exactes verifiees par `content-registry.test.ts`.
- Verification : typecheck, lint, check:copy, vitest 162/162, build 182 pages (polices simulees), Playwright 124/124, captures desktop (APIs & backends, Pick4Me, Ops Agent) et mobile 390 (pas de debordement).

### 2026-10-31 (conversion : deux parcours, devis gratuit, reassurance, SEO)

- Contexte : analyse comparative avec FE-INTERSOFT apportee par Rayan. Decision : vendre a la fois des sites vitrines accessibles et des applications/SaaS a budget eleve, avec deux parcours distincts sous une seule marque. Evolution, pas refonte graphique.
- **Langue par defaut** : `preferredLocaleFromHeader` (i18n.ts) utilise par `middleware.ts` et `(default)/page.tsx`. `/` va vers `/fr` si le francais figure dans Accept-Language ou si l'en-tete est absent ; `/en` seulement si le navigateur ne liste que d'autres langues.
- **Devis gratuit** : `/fr/devis-gratuit` et `/en/free-quote` (`quotePath`, `?type=site|app|other` preselectionne le type). `forms/quick-quote-form.tsx` envoie via `/api/contact` les memes champs que le formulaire contact (nom, email, sujet construit depuis le type, message) : aucun nouveau champ collecte, politique de confidentialite inchangee. Evenements `quote_form_start/submit/success/error`. Lien vers le parcours detaille en 5 etapes conserve.
- **CTA** : en-tete et menu mobile « Demander un devis gratuit » (ctaId `nav_free_quote`). Accueil : bouton devis + « Voir nos realisations » ; CTA final a deux boutons (devis / projet d'application). Pages service : devis avec type selon le service + lien vers la landing adaptee. Etudes de cas et fiches : lien secondaire vers l'offre applications (ou sites pour Manteigaria). `ClosingCta` accepte un bouton `secondary`.
- **Accueil** : nouveau H1 « Sites web, applications et logiciels sur mesure. », deux cartes de parcours dans le hero (le mur de captures passe a 50 % de largeur), section `#trust` (Reassurance) apres la methode.
- **Landings** (`content/landings.ts`, `components/landing/`) : `/fr/site-internet-commerces-pme` + `/en/websites-small-businesses` (benefices, exemples honnetement etiquetes, inclus, deroule, liens vers les pages locales `/site/...`, FAQ, formulaire court type site) et `/fr/developpement-application-saas` + `/en/application-saas-development` (benefices, etudes de cas, competences, liens vers les 6 services, processus, FAQ, formulaire type app). JSON-LD Service + FAQPage + Breadcrumb. Les anciennes URL SEO (`site-internet-petite-entreprise`, `creation-site-vitrine`, `application-web-sur-mesure`, `small-business-website`, `custom-web-application`) redirigent desormais vers ces landings (config/legacy-redirects.mjs).
- **Reassurance** (`trust/reassurance.tsx`, variantes general/site/app) : uniquement des faits verifiables (4 produits du studio en production avec liens, dev depuis 2020, mission STMicroelectronics 2024), avantages de l'interlocuteur unique, processus, technologies. Aucun temoignage, chiffre client ou resultat commercial. `trust/audience-paths.tsx` : les deux parcours en cartes (index services).
- **SEO** : titre et description d'accueil orientes recherche ; `seo` (titre, description) et `benefits` ajoutes a chaque service (metadata + bloc « Ce que vous y gagnez ») ; JSON-LD Service + FAQPage sur les pages service (`buildServiceJsonLd`, `buildFaqJsonLd` dans seo.ts) ; sitemap avec les 2 landings et la page devis ; menu Services reorganise (PAR BESOIN / CONCEVOIR / OPTIMISER & EXPLOITER), repris dans le footer.
- CLAUDE.md : ligne de positionnement mise a jour (deux parcours a egalite).
- Verification : typecheck, lint, check:copy, vitest 163/163, build 194 pages (polices simulees), Playwright 124/124, redirections et titres verifies au curl, captures desktop (accueil, landings, devis, service, index services) et mobile 390 sans debordement.
- A faire cote Rayan : adresse contact@rayanstudios.com (puis changer `BRAND.email`), avis clients reels si disponibles (jamais inventes), tenir la promesse de maquette sous 24 h ouvrees.

### 2026-10-31 (refonte UX/UI de /services, /work et des etudes de cas)

- Decision apres revue d'un prototype externe (nouvelle identite citron/serif rejetee) : garder 100 % de la direction artistique, refaire la mise en page de ces pages. Maquettes validees (services 8,5/10, work 9/10, etude de cas 7,5/10 faute de captures), puis ajustements demandes : parcours sites renforce, pas de compteurs dans le hero Work, cartes entierement cliquables avec hover, aucun emplacement provisoire publie.
- **/services** (`services/services-index.tsx`) : hero oriente resultat, 3 portes en chevauchement (Creer un site web -> landing sites, Developper une application -> landing SaaS, Faire evoluer l'existant -> ancre), sections editoriales alternees (vraie capture 7/12, texte 5/12 : titre de service, description, 3 benefices, projet preuve avec statut, devis gratuit + lien service). Parcours 01 renforce : Sites premium & refonte (Manteigaria, badge Concept) + bloc « maquette gratuite sous 24 h ouvrees » (cibles restaurants, commerces, independants, PME, liens vers 5 pages locales). Parcours 03 en 4 cartes (automatisation, IA generative, DevOps, CRA). Bandeau stack avec logos, CTA final. `trust/audience-paths.tsx` supprime.
- **/work** (`work/work-index.tsx`, `work/work-portfolio.tsx` client) : hero sans compteurs + defilement des vraies captures (`HeroScreenRow`), filtres (Applications & SaaS, Sites & design, IA, DevOps) avec `aria-pressed`, legende des statuts, portfolio asymetrique (Pick4Me en grand avec site + ecran mobile, Pont Factur-X en collage 3 captures sur fond sombre, GoodCall sur son jaune, DocExtract, Manteigaria en pleine image avec « Concept, refonte non commandee »), « Derriere les ecrans » pour les 3 projets techniques (role, stack). Quand un filtre laisse une seule carte dans une rangee, elle prend toute la largeur. `work-project-block.tsx` et `more-work-grid.tsx` supprimes.
- **Etudes de cas** (`case-study-page.tsx`, `case-study-hero.tsx`, `case-study-gallery.tsx`) : ouverture (fil d'Ariane, statut, plateformes, liens site/stores, composition site + ecran mobile), apercu, problematique + objectifs, galerie par parcours (`ProjectRecord.screens`, captures reelles uniquement, groupes vides non rendus), fonctionnalites avec benefice (`capabilities[].benefit`), engineering, technos, Product & UX, livrables verifiables (liens publics), projets similaires, CTA. `project-gallery.tsx` et `next-project.tsx` supprimes (`next` n'est plus utilise). Fiches resumees (Ops, CI/CD, infra, DocExtract, Manteigaria) : mise en page article inchangee.
- Contenu : `public/realisations/pick4me-app.webp` (ecran de l'app recadre depuis la capture du site), `heroCompanion` et `screens` pour Pick4Me, Pont Factur-X, GoodCall ; benefices pour leurs fonctionnalites ; `WORK_FILTERS`, `WORK_THEMES`, `WORK_PLATFORMS` dans `content/visuals.ts` ; `projectStatusBadge` + `StatusBadge` (produit en ligne, concept, projet technique, mission client).
- **Captures a fournir par Rayan** (non publiees tant qu'absentes) : Pick4Me parcours client, parcours Helper, chat et suivi, back-office ; GoodCall ecrans mobiles ; DocExtract et Pont Factur-X ecrans connectes ; Manteigaria ancien site pour un vrai avant/apres. Ajout : un groupe dans `screens` du projet.
- Verification : typecheck, lint, check:copy, vitest 163/163, build 194 pages, Playwright 124/124 (e2e Work mis a jour), captures desktop 1440 et mobile 390 (aucun debordement horizontal).

### 2026-10-31 (carrousel des produits sur /work)

- Demande de Rayan : passer le portfolio produits de /work en carrousel. `work-portfolio.tsx` : `ProductCarousel` (defilement horizontal natif avec scroll-snap, swipe mobile, fleches precedent/suivant, onglets par produit, compteur 01/05, fleches clavier quand le carrousel a le focus, `aria-roledescription`, defilement instantane si `prefers-reduced-motion`). Une diapositive par produit (Pick4Me, Pont Factur-X, GoodCall, DocExtract, Manteigaria) aux couleurs du produit, texte a gauche, composition de vraies captures a droite ; Manteigaria en pleine image avec le libelle concept. Les filtres reconstruisent le carrousel (remontage par `key`). Pas de defilement automatique (accessibilite). Projets techniques toujours en grille dessous.
- Verification : typecheck, lint, check:copy, vitest 163/163, build 194 pages, Playwright 124/124, test manuel du carrousel (suivant x2 = 03/05, filtre Sites & design) en 1440 et 390 sans debordement.

### 2026-10-31 (carrousel etendu a l'accueil et aux deux landings)

- Demande de Rayan : appliquer le carrousel aux autres sections de projets. `ProductCarousel` extrait dans `src/components/work/product-carousel.tsx` (props `keys`, `labels` optionnels qui remplacent la ligne de categories, `featuredAttr`, `ariaLabel`). Utilise par `/work` (`work-portfolio.tsx`), l'accueil (`home/selected-work.tsx`, 3 projets, attribut `data-featured-project` conserve pour les tests de hierarchie) et la section `#exemples` des deux landings (`landing-page.tsx`, libelles issus de `landings.ts`).
- Corrections : libelle Manteigaria des landings passe a « Site vitrine, avant / apres » (evite le doublon avec la pastille concept) ; diapositives en `content-start` sur mobile (plus de vide entre texte et visuel) ; degrade vertical plus sombre sur mobile pour la diapositive photo Manteigaria. Imports inutilises retires de `landing-page.tsx`.
- Verification : typecheck, lint, check:copy, vitest 163/163, build 194 pages, Playwright 124/124 (build avec `NEXT_PUBLIC_GA_ID=G-TEST`, sinon les tests du bandeau cookies echouent en `next start`), captures 1440 et 390 de l'accueil et des deux landings sans debordement horizontal.
- Non verifie : rendu sur Safari iOS reel (scroll-snap).

### 2026-10-31 (angles droits et fin des cartes a icone)

- Demande de Rayan : les cartes « icone dans un carre + titre + texte » font « genere par IA », et tous les angles arrondis passent en angle droit.
- Angles : `--rs-radius-sm/md/lg` a 0 dans `globals.css` ; tous les `rounded-full`, `rounded-xl`, `rounded-lg`, `rounded-2xl` des composants passent en `rounded-none` (boutons, pastilles, chips, onglets, header flottant, badges de statut, cadre navigateur du carrousel) ; images OG/Twitter a 0. Exceptions volontaires : petits points de statut (`before:rounded-full`, `h-2 w-2`) et cadres de telephone des mockups (`rounded-[1.5rem]` a `rounded-[2rem]`). `carousel-embla.tsx` et `logos3.tsx` non touches (non utilises). Regle : ne plus introduire d'arrondi hors de ces exceptions.
- Cartes a icone supprimees, mise en forme differente selon la page : landing sites = liste editoriale numerotee (`data-benefits="list"`) ; landing SaaS = colonnes sous filet epais avec compteur 01 / 04 (`data-benefits="columns"`) ; pages service « Ce que vous y gagnez » = affirmations separees par filets verticaux ; studio = principes numerotes sous filet ; accueil offres = index en lignes titre | description. Champ `icon` et type `BenefitIcon` retires de `landings.ts`.
- Verification : typecheck, lint, check:copy, vitest 163/163, build 194 pages, Playwright 124/124, captures 1440 et 390.
- Suite : maquettes d'une identite par famille de pages (services, work, landings, studio), a valider avant code.

### 2026-10-31 (une identite par famille de pages)

- Demande de Rayan : les pages se ressemblaient trop (meme bandeau noir photo, meme grille de cartes, meme carte CTA sombre). Cinq maquettes validees (« go pour ca »), puis code. Attribut `data-page-identity` sur chaque page.
- /services « Sommaire » (`services-index.tsx`) : hero clair et typographique (titre geant, pas de photo, header `light`), deux portes Sites / Applications, sommaire des 8 services groupes par parcours (`#parcours-sites`, `#parcours-applications`, `#parcours-evoluer`, lignes `data-service-row`). Au survol ou au focus clavier, la ligne passe en noir et une vraie capture apparait (desktop). CTA final en ligne, plus de carte sombre.
- /work « Mur d'ecrans » (`work-index.tsx`) : hero plein ecran de vraies captures + compteurs calcules depuis `projectStatusBadge` (produits en ligne, mission client, concept). Filtres en onglets. Carrousel en bande avec apercu de la diapositive suivante (`ProductCarousel peek`). Index tabulaire de tous les projets (projet, type, stack, statut) a la place des cartes techniques.
- Landing sites « Chaleureuse » : hero creme (`--rs-warm`, `--rs-warm-ink`, `--rs-terra`), titre serif avec « envie » en italique terre cuite, visuel Manteigaria en navigateur + telephone avec tampon « maquette offerte » et legende concept. Signature : frise Jour 0 / Sous 24 h / Ensuite (`timeline` dans `landings.ts`). Titres serif, puces secteurs creme, panneau formulaire creme. Header `light`.
- Landing applications « Plan technique » : hero `.blueprint-grid`, libelles mono, capture Pont Factur-X annotee avec sa stack reelle. Signature : architecture en 4 couches avec logos (`architecture`) et fiche livrables (`deliverables`). Process conserve.
- /studio « Editorial » (`studio-page.tsx`) : citation serif geante, fiche d'identite (faits reels, pas de portrait), bandeau Seoul, texte d'intro, frise UNYC 2020 a 2023 / ST 2024 / Rayan Studio aujourd'hui avec liens produits, citation, principes. Header `light` pour cette seule page studio.
- Verification : typecheck, lint, check:copy, vitest 163/163 (test work mis a jour), build 194 pages, Playwright 124/124, captures 1440 et 390 sans debordement.
- Non verifie : rendu reel des polices serif (le build cloud utilise une police simulee), Safari iOS.
- A faire si Rayan fournit une vraie photo : remplacer le bandeau Seoul du studio.

### 2026-10-31 (simplification : navbar, echelle 80 %, telephone Manteigaria)

- Navbar : plus de mega-menus. Quatre liens directs (`getPrimaryNav` dans `navigation.ts`) : Sites web, Applications, Realisations, Studio, avec `aria-current` sur la page active, + FR/EN + « Demander un devis gratuit ». Menu mobile : les memes quatre liens en grand. `desktop-mega-menu.tsx` supprime. Le footer garde la carte complete du site (`getNavigation`), y compris Services et Ressources.
- Echelle : `html { font-size: 80% }` a partir de 1024 px (tout le site est en rem), demande de Rayan d'avoir le rendu « zoom 80 % ». Mobile et tablette restent a 100 %. Les diapositives du carrousel passent a `lg:min-h-[66svh]` pour garder la hierarchie de l'accueil.
- Landing sites : le telephone du hero affiche une vraie vue mobile du concept Manteigaria (`/realisations/manteigaria-mobile.webp`, composee a partir de la photo et de la typo du concept, car le deploiement Vercel du concept renvoie 404). Bloc « Par activite et par ville » retire de la landing. Point d attention SEO : plus aucun lien interne du site principal vers les 70 landings `/site/[sector]/[city]` (seulement le sitemap et leurs liens croises) ; a reevaluer si leur trafic baisse.
- Tests : `site-header.test.tsx`, `e2e/navigation.spec.ts`, `e2e/motion.spec.ts` mis a jour (liens directs au lieu des menus). Vitest 163/163, build 194 pages, Playwright 122/122.

### 2026-10-31 (echelle 90 % et capture Pick4Me detouree)

- Echelle desktop passee de 80 % a 90 % (`html { font-size: 90% }` a partir de 1024 px), a la demande de Rayan.
- `pick4me-app.webp` : les coins blancs autour du cadre du telephone sont maintenant transparents (ils se voyaient sur le mur d'ecrans sombre de /work). Detourage limite a l'exterieur du cadre, ligne par ligne, le contenu de l'ecran est intact. Penser a vider `.next/cache/images` en local pour voir la nouvelle version.
- Verification : build 194 pages, Playwright 122/122 a 90 %.

### 2026-10-31 (direction A « Grand format » sur tout le site)

- Contexte : analyse de 12 agences (Instrument, Clay, Adchitects, 500 Designs, Phenomenon, DD.NYC, Baunfire, Wavespace, Duck, Lounge Lizard, Dotlogics, Small Projects Bureau), 3 directions maquettées, Rayan choisit A puis valide les maquettes des pages et le bandeau cookies (« go »).
- Système A : fond `#f2f1ed`, encre `#0e0e10`, muted `#646469`, un seul accent (violet `#5957d9`). Polices `Inter_Tight` (titres très gras, UI) et `Instrument_Serif` (phrases clés, récit) via `next/font` dans `src/app/_shared/root.tsx`. Angles droits partout. Plus aucun bandeau noir en haut de page : `headerTopTheme="light"` sur toutes les pages commerciales.
- Signature : `GiantWord` (`src/components/ui/giant-word.tsx`), nom de page en très gros étiré sur la largeur du conteneur, décoratif (`aria-hidden`), plafonné (`maxRem`), ajusté par mesure (ResizeObserver qui ne réagit qu'aux changements de largeur, sinon boucle infinie). Utilisé : accueil (RAYAN STUDIO), Services, Réalisations, études de cas (nom du projet, h1 sr-only), landings (SITES WEB / APPLICATIONS), Studio. `PageHero` (ui) passe en clair avec prop `word` optionnelle et filet noir ; les héros sombres restants (Rayan, méthode, FAQ, insights, légal, 404) passent en clair avec `.page-hero-rule`.
- Accueil réécrit (`home/home-sections.tsx`) : RAYAN STUDIO + ligne 3 colonnes (h1, cible, réponse 24 h + CTA), Pick4Me plein écran (`FeatureProject`), phrase serif, réalisations en cartes 7/5 puis 5/7 (`WorkCard`), services en lignes, preuves (4 produits calculés, 170+ pipelines ST, 2020, 1 interlocuteur), CTA de fin. Sections : hero, selected-work, services, trust, final-cta. Anciens composants home supprimés (expertise, méthode, offres, insights, studio-intro, hero-screen-wall…), `product-carousel.tsx` supprimé.
- `work/work-card.tsx` : `StatusDot` (pastille + libellé, `long` affiche le libellé concept complet), `WorkCard`, `FeatureProject`. /work : mot géant, compteurs dans le fil d'Ariane, filtres en onglets, projet phare plein écran, cartes alternées, index tabulaire.
- Études de cas : nom géant, résumé, liens, ligne d'identité (statut, type, plateformes, année, stack) + captures, problématique en serif.
- Landings : un seul héros A (mot géant, h1, CTA violet, promesses), visuel réel (Manteigaria ordinateur + téléphone, Pont Factur-X), frise J0 / 24 h / Ensuite en gros chiffres, architecture 4 couches, livrables en langage clair. Tokens crème/terre cuite et grille de plan supprimés.
- `ClosingCta` : bande noire pleine largeur, « Parlons de votre projet → » en très gros. Footer sombre dans la continuité. Header : marque « Rayan Studio », bouton « Devis gratuit » avec point vert. Bandeau cookies noir, « Cookies » en gros, Accepter / Refuser de même poids.
- Accessibilité : vert de statut `#136b33`, `.num-outline` devient un chiffre plein violet (les contours étaient trop pâles pour WCAG). Blobs décoratifs `body::before/after` supprimés (ils créaient un vide sous le footer).
- Tests mis à jour : home (ordre des sections, hiérarchie A), navigation (marque), routes, LocalSeoLanding, work-index. Vérification : typecheck, lint, check:copy, vitest 160/160, build 194 pages, Playwright 122/122, captures 1440 et 390 avec les vraies polices injectées.
- Non vérifié : rendu réel des polices Google dans le build (le build cloud utilise une police simulée), Safari iOS. Photo de Rayan toujours attendue pour la page Studio.

### 2026-10-31 (les projets ne sont présentés qu'une fois)

- Demande de Rayan : trop de redondance, les mêmes projets revenaient partout. Règle désormais : **les projets (Pick4Me, Pont Factur-X, GoodCall, DocExtract, Manteigaria, mission ST, Ops Agent…) ne sont présentés que sur la page Réalisations et dans leurs études de cas.** Ailleurs : un lien « Voir les réalisations » au plus, jamais de liste ni de capture de projet.
- Accueil : plus de grille de projets ni de Pick4Me en plein écran. Section `#statement` (`HomeStatementA`) : image d'ambiance `/images/desk-night.webp`, phrase serif, grand lien « Voir les réalisations ». Le lien secondaire du héros est retiré (un seul accès). Preuves : 4 produits (compté), 24 h, 2020, 1 interlocuteur (la stat ST est retirée).
- Landings : visuels de projet remplacés par des images de thème (`/images/wireframe.webp` sites, `/process/launch.webp` applications), légendes supprimées, section « exemples » supprimée, le lien secondaire mène à /work. Champs `work`, `workTitle`, `workLead`, `heroCaption` retirés de `landings.ts`.
- Bloc réassurance : plus de liste de produits ni de mention ST, un compteur et un lien. Services : plus de captures au survol ; pages service : section « Projets » et `service-proof.tsx` supprimées, champ `proofProjects` retiré. Studio : plus de puces produits (le parcours UNYC / ST reste, c'est la biographie). `RAYAN_CONTENT` ne cite plus les produits. Footer : la colonne Réalisations n'a plus qu'un lien. Études de cas : « Projets similaires » remplacé par un grand lien « Toutes les réalisations ».
- Tests : home (aucun projet nommé, `#statement`), service-page, content-registry, motion, home e2e. Vitest 160/160, build 194 pages, Playwright 121/121.
- Non touché volontairement : la page CRA (offre séparée) cite la mission ST comme référence, les 70 landings locales (`Showcase.tsx`) et les articles.

### 2026-10-31 (en-têtes nuit, retour du héros d'accueil)

- Demande de Rayan : retrouver l'accueil d'avant (héros nuit) et que toutes les autres pages ouvrent sur un en-tête nuit avec une image fondue dedans. Le corps des pages reste en direction A (fond clair, typo Inter Tight / Instrument Serif, angles droits).
- Accueil : `home-hero.tsx` et `hero-screen-wall.tsx` restaurés depuis l'historique (titre « Sites web, applications et logiciels sur mesure. », CTA « Demander un devis gratuit » / « Voir nos réalisations », « Choisissez votre parcours » avec deux portes, mur d'écrans incliné qui défile à droite). Le mur est **purement décoratif** : `aria-hidden`, `alt=""`, aucun nom de produit (exception validée à la règle « projets sur Réalisations seulement »). Écrans Ops Agent et CI/CD ajoutés. `HomeHeroA` (mot géant) supprimé ; les sections suivantes (`#statement`, services, preuves, CTA) restent.
- Nouveau composant `src/components/ui/night-band.tsx` : bande `rs-theme-dark`, photo de thème en `fill` avec `.night-band-image` (masque qui fond l'image depuis la droite et vers le bas, opacité 0,78, 0,45 en mobile), voile `.night-band-shade`, `hero-glow` si pas d'image. `dim` pour les captures produit (études de cas, fiches projet).
- `PageHero` utilise `NightBand` (prop `image` réactivée, `imagePosition`). En-têtes sur mesure passés en bande nuit : landings (image = `heroImage`, la figure sous le héros est supprimée ; `/services/web.webp` sites, `/images/code.webp` applications), étude de cas et fiche projet (`project.heroImage`, `dim`), studio (Séoul ; la figure Séoul du corps est retirée), Rayan, FAQ, méthode, article, catégorie de ressources, pages légales, 404 (glow).
- Images par page : `PAGE_HERO_PHOTOS` et `SERVICE_HERO_PHOTOS` dans `src/content/visuals.ts`.
- Header : `CommercialPageShell` passe par défaut en `headerTopTheme="dark"` ; lien actif en `#8a88f2` sur fond nuit. Les 70 landings locales gardent leur header clair.
- Tests : e2e home (héros nuit, mur décoratif, portes). Vitest 160/160, build 194 pages, Playwright 121/121.
- Suite (même jour) : la section `#statement` de l'accueil (photo encadrée + phrase serif sur fond clair) est refaite dans la nuit, dans le prolongement du héros : `/images/desk-night.webp` en plein cadre fondue en haut et en bas (`.statement-image`, `.statement-shade`), phrase serif alignée à gauche en encre claire, grand lien « Voir les réalisations » entre deux filets. Le fond clair reprend à « Ce que je construis ». Test e2e home adapté.

### 2026-11-02 (audits accueil : correctifs rapides et bloc fondateur)

- Audits SEO / critique / technique de l'accueil (session locale, rapport dans `.impeccable/critique/`, non versionné). Correctifs rapides commités : `og-image.tsx` renommé `opengraph-image.tsx` (l'image de partage était en 404), `FunnelTracking` suit les vraies sections de l'accueil, le header réapparaît au focus clavier, sélection et lien d'évitement aux couleurs actuelles, mur d'écrans limité aux 4 produits (Ops Agent et la mission CI/CD retirés).
- Décision de Rayan : le fondateur et les 4 produits en ligne sont nommés sur l'accueil (assouplit la règle « projets sur Réalisations seulement » : une liste de liens, pas de vitrine). Nouvelle section `#founder` (`HomeFounderA`) après `#statement` : « Qui construit », h2 « Rayan Sekkat », rôle, deux paragraphes à la première personne (Séoul, distance, FR/EN), lien « Mon parcours », liste « Mes produits en ligne » (Pick4Me, Pont Factur-X, GoodCall, DocExtract, filtrés par statut « en ligne », chacun lié à son étude de cas). Pas de photo (aucune photo réelle fournie). Démos, missions et concepts restent hors de l'accueil.
- Délais : « 24 h ouvrées » = jours ouvrés français (choix de Rayan), précisé dans le bloc fondateur et la preuve « 24 h ».
- Reste du plan d'audit : hiérarchie du héros (choix de parcours d'abord, un seul lien réalisations), style de focus dessiné, contrôle de pause du mur, échelle typographique, métadonnées (longueurs titre/description, schema), redirection apex 308 dans Vercel (à faire par Rayan).
- Tests : home unitaire et e2e (fondateur + 4 liens produits, rien d'autre). Vitest 160/160, build 194 pages, Playwright 121/121.

### 2026-11-02 (parcours sites web élargi, plus de cible commerces/restaurants)

- Décision de Rayan : le parcours sites web n'est plus limité aux cafés, bars, restaurants et commerces. Il se définit par le service (création et refonte), sans public cible nommé. La maquette gratuite sous 24 h ouvrées reste, pour tout projet de site.
- Landing renommée : `/fr/site-internet-commerces-pme` → `/fr/creation-site-internet`, `/en/websites-small-businesses` → `/en/website-design` (dossiers déplacés, helper `smbLandingPath` → `websitesLandingPath`). Redirections 308 depuis les anciennes URL et chaînes legacy repointées directement (`config/legacy-redirects.mjs`).
- Copy mise à jour : contenu `WEBSITES` FR/EN (`src/content/landings.ts`), carte héros (« Création, refonte »), groupe sites de `/services`, libellé nav/footer « Création de site internet », meta description de l'accueil, service `web` (description et SEO), `studio.ts` (idealFor), `PRODUCT.md`, `CLAUDE.md`.
- Image de partage refaite dans l'univers Direction A (nuit, lueur indigo, sans liste « Restaurants • Cafés… ») ; `twitter-image.tsx` réexporte `opengraph-image.tsx`. Piège : satori refuse une couleur unie en dernière couche de `background` (réponse vide du serveur) ; utiliser `backgroundColor` + `backgroundImage`.
- Landings locales `/site/[secteur]/[ville]` : décision « hors maillage principal ». Constat : elles n'étaient déjà liées ni dans la nav ni dans le footer, seulement dans le sitemap (laissé tel quel). Contenu non modifié.
- Non modifié volontairement : `src/lib/service-seo.js` et la page `a-propos-methodologie-preuves` (URL legacy redirigées), `components/site/*` (landings locales), `pick4me.ts` et `manteigaria.ts` (contenu factuel), `ui/logos3.tsx` (non importé).
- Vérification : `npm run verify` OK (Vitest 160/160, build), `git diff --check` OK ; en dev, nouvelles routes 200, anciennes URL 308 vers les nouvelles, canonical/hreflang à jour, `/opengraph-image` et `/twitter-image` 200 image/png (rendu vérifié). Non lancé : Playwright.
- Suite possible : graisse 800 sur l'image de partage (charger Inter Tight dans `next/og`, aujourd'hui police par défaut).

### 2026-11-02 (accueil : hiérarchie du héros et doublons, étape 3 du plan d'audit)

- Héros : ordre titre → intro → les deux parcours → un seul CTA « Demander un devis gratuit ». Bouton « Voir nos réalisations » retiré (le statement garde le grand lien « Voir les réalisations »). Libellé « Choisissez votre parcours » et kickers des cartes retirés (la liste garde un `aria-label`, attribut `data-hero-paths`). Cartes sur `bg-rs-surface` au lieu du verre `bg-white/[0.04]` + flou ; survol en couleur seule (plus de translation). h1 en 800 et -0.045em (DESIGN.md).
- Services : lignes 01 et 02 réécrites pour ne plus répéter les cartes du héros (plus de second « Maquette gratuite ») ; numéros 01-04 et libellé « Services » retirés.
- Statement : hauteur minimale réduite (bureau 50rem → 42rem) pour supprimer la bande vide au premier défilement.
- Tracking : `hero_view_work` n'existe plus ; `hero_free_quote` et `hero_path_*` restent.
- Vérification : `detect --scope layout` sans finding, `npm run verify` OK (160/160), Playwright `e2e/home.spec.ts` 12 passés / 2 ignorés (assertion du libellé remplacée par le compte des 2 cartes), captures 1440 et 390 relues.
- Reste : bannière cookies trop haute qui couvre le héros (étape 4, harden), style de focus, pause du mur, échelle typo, métadonnées.

### 2026-11-02 (bannière cookies compacte et menu mobile en dialogue, étape 4)

- `CookieConsent` : barre pleine largeur en bas (filet haut, plus d'ombre ni de gros titre « Cookies »), texte et boutons sur une ligne dès `sm`, boutons hauts de 44 px. Hauteur mobile environ 130 px au lieu de 250 : les deux cartes de parcours du héros restent visibles. Logique de consentement inchangée (aucune mise à jour de la politique de confidentialité nécessaire).
- `RootBody` (`src/app/_shared/root.tsx`) : la bannière est rendue juste après le lien d'évitement, donc atteinte tôt au clavier (elle était le dernier des 53 arrêts de tabulation).
- `MobileMenu` : `role="dialog"`, `aria-modal`, `aria-label="Menu"` ; nouvelle prop `toggleRef` pour inclure le bouton fermer du header dans le piège de focus (il n'était pas atteignable au Tab).
- Non traité : `aria-controls` pointe vers un id présent seulement menu ouvert (le test unitaire du header l'attend fermé), fond non `inert`.
- Vérification : lint, typecheck, check:copy, Vitest 160/160 ; Playwright navigation + accueil 23 passés / 13 ignorés ; captures 1440 et 390 relues. Build non relancé dans cette étape (serveur de dev de Rayan en cours, cf. mémoire « no build while dev runs »).
- Incident : un premier passage E2E a échoué en masse (19 tests) parce que le serveur de dev renvoyait « Internal Server Error » sur toutes les pages ; redémarré, plus reproduit, cause exacte non identifiée.

### 2026-11-02 (pause des animations du héros, étape 5)

- Nouveau `HeroMotionToggle` (`src/components/home/hero-motion-toggle.tsx`, client) : bouton pause/lecture 44 px en bas à droite du héros (`aria-pressed`, libellé FR/EN, masqué sous `prefers-reduced-motion`). Il pose `data-motion-paused` sur la racine `[data-hero-motion]` quand l'utilisateur met en pause ou quand un IntersectionObserver voit le héros sortir de l'écran (WCAG 2.2.2 + coût GPU/batterie).
- `globals.css` : `animation-play-state: paused` sur les pistes du mur, la rangée mobile et `.hero-glow` sous `[data-motion-paused]` ; `will-change: transform` seulement tant que les boucles tournent. Pause au survol conservée.
- Détecteur : exclusion `gradient-text` limitée à `src/app/globals.css` (exception `.num-gradient` de DESIGN.md), enregistrée dans `.impeccable/config.json`.
- Test : nouveau cas E2E « hero motion can be paused, and pauses itself off-screen » dans `e2e/home.spec.ts`.
- Vérification : lint, typecheck, check:copy, Vitest 160/160 ; Playwright accueil + navigation 24 passés, 1 échec instable (parcours menu mobile, délai de navigation sous charge ; 3/3 en relance isolée) ; captures 1440 et 390 relues. Build non relancé (serveur de dev en cours).

### 2026-11-02 (finitions accueil : focus, tokens, titres, SEO, étape 6)

- Focus clavier dessiné : `:focus-visible` global (2 px `--rs-accent-fg`, décalage 3 px, remappé en indigo clair sur la nuit). Lignes de services et grand lien réalisations : inversion encre au focus comme au survol.
- Tokens : `--rs-dark-accent-fg` (#8a88f2, réutilisé par `.rs-theme-dark`) et `--rs-live` (#3ddc84) ; le header ne code plus ces couleurs en dur. Tuiles du mur sur `--rs-border` au lieu de `border-white/10`. Labels du footer de 11 px à `text-xs`.
- SEO accueil : titre FR « Sites web, applications et SaaS sur mesure | Rayan Studio » (57 car.). Statement devenu `h2` (style inchangé), h2 masqué « Le studio en quelques repères » sur les chiffres, flèche « → » sortie du h2 de `ClosingCta` (h2 en `inline`, rendu identique, partagé par 8 pages). JSON-LD : Person `url` vers la page Rayan, `worksFor`, `homeLocation` Séoul, `knowsLanguage` ; ProfessionalService `url` localisée, `image` (`/opengraph-image`), description sans « premium », `areaServed` France/Europe ; WebPage `name` aligné sur le titre.
- E2E : `routes.spec.ts` attend 19 redirections (15 + 4 du renommage). Piège : la suite complète sur un `.next` vide avec le nombre de workers par défaut corrompt les manifestes du serveur de dev (`SyntaxError ... JSON at position`), d'où 109 faux échecs ; lancer `npx playwright test --workers=2` ou sur un `.next` déjà chaud.
- Vérification : `npm run verify` OK (160/160, build), HTML construit inspecté (titre, plan h1/h2, JSON-LD), Playwright complet 121 passés + routes 40/40 après correction, 0 échec.
- Laissé en l'état : `.brand-wordmark` (Georgia, couche legacy), signalé par le détecteur.

### 2026-11-02 (seconde critique/audit puis passe « Tout »)

- Mesures après la première série (dev local) : critique 22 → 24/32, audit 14 → 17/20. Snapshot `.impeccable/critique/2026-11-02T02-07-43Z__…`.
- Fondateur dans le premier écran : ligne « Rayan Sekkat, ingénieur logiciel à Séoul. Je réponds moi-même à chaque demande. » sous le CTA du héros (lien vers la page Rayan), sans photo (choix de Rayan). Lead du héros sans « interlocuteur unique » ; repère « 1 seul interlocuteur » retiré (grille de 3).
- Preuve sites web : les 4 produits sont aussi des sites que Rayan a conçus et mis en ligne (pont-facturx.com, pick4me.be, goodcall.gg, getdocextract.com). Le domaine (tiré de `liveUrl`) s'affiche dans la liste « Mes produits en ligne », et la ligne services « Sites web & refonte » dit « comme ceux de mes produits ». Aucune capture ajoutée : le mur montrait déjà ces sites.
- Bannière cookies : publie sa hauteur dans `--consent-h` (ResizeObserver) ; `html { scroll-padding-bottom }` et `[data-site-footer] { padding-bottom }` l'utilisent, le focus ne passe plus dessous. Plus compacte sur mobile. Mesuré à 390 : bas du CTA à y=700, haut de la barre à y=719.
- Héros : mur seulement à partir de `xl` (1280 px), rangée en dessous, plus de chevauchement à 1024 ; hauteur mini plus basse et statement moins haut, le vide du bas disparaît (le statement entre dans le premier écran à 1440). Cartes plus serrées sur mobile, flèche → au lieu de ↗.
- Accessibilité : liens de langue « EN, English version » / « FR, version française » avec `hrefLang`/`lang` (WCAG 2.5.3) ; menu mobile sans `aria-modal`, fond (`#main-content`, footer) rendu `inert` pendant l'ouverture.
- Finitions : libellé « Qui construit » retiré, paragraphe fondateur à 65ch, `p { text-wrap: pretty }`, flèche du statement sans glissement, `hover:text-white` remplacé par `--rs-dark-fg`, lueur et ombre du statement en `color-mix` sur les tokens, fond de page nuit ou papier sur les pages Direction A (`body:has(#main-content)`), plus de flash beige.
- Non traité : libellés à 10,8 px sur bureau (spec DESIGN.md 0.75rem × racine 90 %), sens du point vert « disponible ».
- Vérification : lint, typecheck, check:copy, Vitest 160/160, Playwright accueil + navigation + routes 65 passés / 13 ignorés (2 workers), mesures et captures à 390, 1024 et 1440. Build non relancé (serveur de dev en cours).

### 2026-11-02 (troisième mesure, puis preuve web, étapes et correctifs d'audit)

- Troisième mesure (dev local) : audit 18/20 (14 → 17 → 18, « Excellent ») ; critique 23/32 avec n/a 7 et 9 (non comparable au 24/32 précédent, n/a 7 et 10 ; noyau commun identique, 21/28). Snapshot `.impeccable/critique/2026-11-02T02-28-39Z__…`.
- Preuve web : captures réelles des pages d'accueil des 4 sites produits (pont-facturx.com, pick4me.be sans bannière cookies, goodcall.gg, getdocextract.com), 1440×900, Playwright, converties en WebP dans `public/realisations/sites/*-site.webp`. Elles remplacent la liste texte du bloc fondateur : grille 2×2 « Mes produits et leurs sites en ligne » (vignette, nom, domaine), liens vers les études de cas. Catégories jargonneuses retirées de cette liste.
- Repères chiffrés (`HomeProofA`) remplacés par `HomeNextStepsA`, section `#next-steps` « Après votre demande » en 3 étapes (formulaire court, réponse sous 24 h ouvrées + maquette gratuite pour un site, devis écrit). Unifie les deux promesses « 24 h ». `FunnelTracking` et `home-page.test.tsx` mis à jour.
- Audit : header sans `transition-all` (seuls transform et couleurs animent, hauteur/padding/flou instantanés) ; `scroll-padding-bottom: calc(var(--consent-h) + 0.75rem)` pour ne plus rogner l'anneau ; après Accepter/Refuser, focus sur `#main-content` (`tabindex=-1`, sans anneau via `[tabindex="-1"]:focus`) ; bannière (`data-consent-bar`) rendue inerte quand le menu mobile est ouvert, menu avec padding bas `--consent-h`. Laissé : les 2 ombres (vocabulaire documenté dans DESIGN.md), couche legacy (utilisée par `components/site`).
- Détecteur : exclusion `design-system-font=georgia` (`.brand-wordmark`, utilisé seulement par `components/site/Navbar.tsx`).
- En attente de Rayan : choix du nouveau titre H1 (3 propositions).
- Vérification : lint, typecheck, check:copy, Vitest 160/160, Playwright accueil + navigation + routes 65 passés / 13 ignorés, captures 1440 et 390 relues. Build non relancé (serveur de dev en cours).
- Titre H1 choisi par Rayan (version A) : « Je conçois et mets en ligne vos sites et applications, sans intermédiaire. » / EN « I design and launch your websites and applications, with no middleman. ». Le title SEO garde « Sites web, applications et SaaS sur mesure ». Specs `e2e/home.spec.ts` et `e2e/motion.spec.ts` mises à jour. Espacements mobiles du héros resserrés (pt-20, intro mt-4, parcours mt-6) pour garder le CTA au-dessus de la bannière à 390 (bas du CTA y=703, barre y=719). Vitest 160/160, Playwright accueil + motion 18 passés / 2 ignorés.

### 2026-11-02 (quatrième mesure, statement Séoul, commits)

- Quatrième mesure (dev local, n/a fixés à 7 et 10) : critique 24/32 (22 → 24 → 24 sur base comparable), audit 20/20. Snapshot `.impeccable/critique/2026-11-02T05-54-31Z__…`.
- Statement : « Vous dormez, *j'avance*. Vous vous réveillez avec la suite. » (EN « You sleep, *I build*. You wake up to the next step. ») au lieu de répéter le H1.
- Preuve web : grille renommée « Sites conçus et mis en ligne par le studio » ; carte héros « Un site qui inspire confiance, comme mes 4 sites en ligne » (chiffre écrit en dur, à mettre à jour si le nombre de produits en ligne change).
- Vocabulaire : « premium » retiré du footer et du menu (« Sites web & refonte ») ; lignes Automatisation et DevOps réécrites en clair.
- P3 audit : `alt=""` sur les vignettes (le titre nomme déjà le lien), `role="list"` sur les parcours, la grille produits et les étapes (Safari).
- Restant connu : moitié droite du héros vide entre 1024 et 1279 px (mur à partir de xl), ligne fondateur sous la bannière cookies à 390 au premier chargement, pas de photo du fondateur, Lighthouse SEO à recontrôler après build (meta description dans le body en dev).
- Vérification avant commit : serveur de dev arrêté, `npm run verify` OK (160/160, build), `.next` vidé, Playwright complet `--workers=2` 123 passés / 13 ignorés / 0 échec.
- Commits sur `design-seo-pass` : `30215b3` repositionnement sites web, `3b536ed` accueil, `bb63657` accessibilité, puis ce journal + DESIGN.md + sidecar.

### 2026-11-02 (premier écran à 1024 et sur mobile, sitemap, robots)

- Héros : le mur d'écrans revient dès `lg` (1024 px) à 44 % de largeur (50 % dès `xl`), colonne texte à 32rem et titre en `text-5xl` entre 1024 et 1279 px ; la rangée horizontale ne sert plus qu'en dessous de 1024. Mesuré : texte jusqu'à x=490, mur dès x=573 à 1024 ; 14 px d'écart à 1280 et 1440.
- La ligne fondateur devient l'intro du héros (« Rayan Sekkat, ingénieur logiciel à Séoul. Je réponds moi-même à chaque demande, du premier échange au lancement. »), au-dessus des parcours : elle n'est plus couverte par la bannière cookies sur mobile. Mesuré à 390 : intro jusqu'à y=325, bas du CTA y=703, barre y=719.
- Carte sites web : le nombre de sites en ligne est calculé depuis `PROJECTS` (statut en ligne + `liveUrl`) au lieu d'un « 4 » en dur.
- Sitemap : `lastModified` = date du build (le sitemap est statique, donc date du déploiement) ; `NEXT_PUBLIC_SITE_LAST_MODIFIED` n'est plus lue (retirée de `.env.example` et de CLAUDE.md ; la variable encore définie dans Vercel est sans effet). robots.txt : directive `Host` retirée (ignorée par Google).
- Vérification : `npm run verify` OK (160/160, build ; sitemap 162 URL datées du build, robots sans Host), Playwright complet `--workers=2` 123 passés / 13 ignorés / 0 échec, captures 1024 et 390 relues.

### 2026-11-02 (critique de la page sites web, puis passe complète)

- Critique `/fr/creation-site-internet` (production) : 20/32 (n/a 7 et 10), 1 P0, 2 P1. Snapshot `.impeccable/critique/2026-11-02T07-27-34Z__…creation-site-internet…`. Pendant la critique, un agent a envoyé un formulaire vide à `/api/contact` en production (rejeté MISSING_FIELDS, aucun email).
- P0 preuve web : nouvelle section `LandingSitesProof` (« Des preuves que vous pouvez vérifier. ») avec les captures réelles des 4 sites produits, leur domaine et un lien externe (nouvel onglet annoncé), plus une ligne fondateur. Remplace le bloc `Reassurance` sur la page sites web (pile technique, compteur, déroulé en double) ; la page applications garde `Reassurance`.
- P1 maquette : figure « À quoi ressemble une maquette ? » sous la frise, avec `public/realisations/manteigaria-mobile.webp` (écran mobile du concept), étiquetée « refonte concept … réalisée par le studio et non commandée », lien vers l'étude de cas. Le concept en ligne `manteigaria-redesign.vercel.app` renvoie 404 DEPLOYMENT_NOT_FOUND : `liveUrl` du projet Manteigaria est un lien mort, non corrigé (décision à prendre).
- P1 formulaire (`QuickQuoteForm`, sert aussi `/devis-gratuit`) : validation côté navigateur (même `EMAIL_RE`, désormais exporté par `src/lib/forms/validation.ts`), aucune requête si un champ manque, erreur sous chaque champ (`aria-invalid`, `aria-describedby`), focus sur le premier champ fautif, libellés « (obligatoire) », focus visible sur les choix de type (`has-[:focus-visible]`), placeholder en `text-rs-muted`, mention en `text-sm`, et confirmation qui remplace le formulaire (maquette ou réponse sous 24 h ouvrées, adresse rappelée, focus sur le titre). Choix « Site vitrine ou refonte » renommé « Création ou refonte de site ».
- P2 : CTA du héros au style du système (encre, indigo au survol) ; bouton « Devis gratuit » du header vers `#devis` sur les pages d'offre (prop `quoteHref` sur `SiteHeader`, `MobileMenu`, `CommercialPageShell`) ; libellés au-dessus des titres de section retirés (sauf celui de la bande de nuit, fil d'Ariane), « Ce qui est compris » devient un vrai h2 ; libellés de la frise un cran plus petits.
- DESIGN.md et sidecar : le rôle Label n'est plus un kicker au-dessus d'un titre de section (choix de Rayan).
- Contraste de l'intro sur la photo de la bande de nuit : voile `.night-band-shade` plus dense au centre (et sur mobile) ; pixel le plus clair derrière l'intro 5,22:1 à 1440 et 5,69:1 à 390 (avant 4,05 et 3,74). S'applique à toutes les bandes de nuit.
- Vérification : formulaire vide = 0 requête, 3 champs invalides avec message, focus sur Nom (1440 et 390) ; `npm run verify` OK (160/160, build) ; Playwright complet `--workers=2` 123 passés / 13 ignorés / 0 échec (un premier passage a eu 120 faux échecs, serveur de test tombé, `ERR_CONNECTION_REFUSED`).

### 2026-11-02 (suites de la seconde analyse SEO de l'accueil)

- Seconde analyse `seo page` de l'accueil en production : 63 → 79/100 (on-page 86, contenu 62, technique 85, schema 78, images 88), aucun critique ni haut.
- Sitemap : `lastmod` seulement là où le contenu a une vraie date (articles : `updatedAt ?? publishedAt`) ; plus de date unique (fixe ou date du déploiement) sur toutes les URL. Build : 16 URL datées sur 162, 2 dates distinctes.
- x-default aligné sur le middleware : les langues non couvertes sont redirigées vers l'anglais, donc x-default → version EN (`src/lib/seo.ts`, `src/app/sitemap.ts`, tests mis à jour). Sans en-tête de langue (Googlebot), `/` mène toujours à `/fr`.
- Schema : `ProfilePage` sur la page Rayan (mêmes `@id` que le `Person` de l'accueil) ; `logo` (`/icon.svg`) sur `ProfessionalService` ; `WebPage.about` vers le studio. `portfolioUrl` laissé à la racine (sa redirection dépend probablement de la langue).
- Accueil : le résumé factuel de chaque produit (`project.summary`, déjà dans les données) s'affiche sous sa vignette ; contenu principal environ 373 mots (seuil 500).
- Non traité : tuiles du mur à rendre eager (3 premières), contenu encore sous 500 mots.
- Vérification : `npm run verify` OK (160/160, build), HTML construit inspecté (sitemap, x-default, logo, about, ProfilePage), captures du bloc fondateur à 1440 et 390, Playwright complet `--workers=2` 123 passés / 13 ignorés / 0 échec.

### 2026-11-02 (skills d'Emil Kowalski : installation et audit global appliqué)

- Installés en global (`npx skills add emilkowalski/skills -g -a claude-code`) : emil-design-eng, animate, review-animations, improve-animations, find-animation-opportunities, animation-performance, animation-vocabulary, apple-design, pick-ui-library, prototype (break-ui, mobile-native, remove-animations déjà présents). Relus : texte seul, aucun script.
- Audit en 4 volets (emil-design-eng, improve-animations, mobile-native, break-ui), lecture seule, puis lots A à D appliqués (choix de Rayan) :
  - A : `future.hoverOnlyWhenSupported` (33 règles :hover toutes sous `(hover: hover) and (pointer: fine)`, plus de survol collant au toucher) ; pause au survol du mur réservée aux pointeurs fins ; retour à l'appui sur les 17 fichiers de CTA principaux (`active:bg-rs-accent-hover active:text-[var(--rs-dark-fg)] active:duration-0`, changement de couleur conforme à DESIGN.md, mesuré #4745bd / #f7f7f4 au toucher et à la souris) ; zoom et décalages au survol retirés (cartes réalisations, insights, offres, flèches, puce ServiceSeoPage) ; header 200 ms `ease-rs` et couleurs 150 ms ; tokens `--rs-motion-fast: 150ms`, `--rs-ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (classe Tailwind `ease-rs`) ; `touch-action: manipulation` et pas de sélection sur les boutons.
  - B (ciblé) : e-mail de confirmation dans un span `[overflow-wrap:anywhere]` + `grid-cols-1` sur la carte du formulaire (160 caractères mesurés sans débordement à 390) ; coches des promesses `shrink-0` ; FAQ, titres de carte et de produit, footer en `min-w-0 [overflow-wrap:anywhere]` ; pluriel du nombre de sites (0 = clause masquée, 1 = singulier) ; compteur de caractères au-delà de 4000 ; `dir="auto"` sur nom et message ; résumés produits en `line-clamp-3`.
  - C : `themeColor` #09090c (landings locales #f2f1ed) ; `100svh` / `min-h-svh` ; `overscroll-contain` sur le menu mobile ; champs à 16 px sous `pointer: coarse` ; `enterKeyHint` et autocomplete (formulaire projet).
  - D : mouvement réduit = transitions limitées aux couleurs et à l'opacité (plus de coupure totale) ; interlettrage du H1 mobile à -0.035em ; boutons désactivés sans survol ; zone de clic du lien de langue agrandie ; fondu des réponses FAQ (`::details-content`) ; lueur des bandes de nuit en pause hors écran (`OffscreenPause`).
- Non traités (décision de Rayan requise) : composants morts animés dans `components/site/` et `ui/`, entrée animée du menu mobile.
- Vérification : typecheck, lint, check:copy, Vitest 160/160, contrôles navigateur (theme-color, courbe du header, survols gated, appui, e-mail long, coches à 320), `npm run verify` OK (build), Playwright complet `--workers=2` 123 passés / 13 ignorés / 0 échec.

### 2026-11-02 (critique 2 de la page sites web, 20 → 24/32, passe « Tout (P1 à P3) »)

- Preuve (`id="exemples"`, `scroll-mt-24`) : d'abord « À quoi ressemble votre maquette », avec la portée des 24 h écrite (« la page d'accueil de votre futur site, en version bureau et mobile, à vos couleurs et avec vos textes »), la maquette Manteigaria en bureau (`manteigaria-before.png`) et en mobile (16rem), étiquetée « refonte concept … non commandée ». Ensuite « Et les sites de mes propres produits », chaque carte avec son `summary`. La figure a quitté le bloc des étapes.
- Attention : `public/realisations/manteigaria-before.png` n'est PAS l'ancien site, c'est la version bureau du concept (même titre « L'Art du Goût » que la maquette mobile). Ne jamais l'étiqueter « avant ». Le nom de fichier est trompeur (aussi utilisé par `heroImage` du cas et par `Showcase.tsx`, legacy).
- Héros : grille 5/7 (`lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`), H1 à gauche ; à droite le chapô, le CTA et le lien secondaire, puis les promesses sur une ligne. Lien secondaire « Voir des exemples » / « See examples » vers `#exemples` (sites web), `workPath` pour les applications.
- Panneau du formulaire : promesses en double remplacées par une phrase fuseau horaire (Séoul, clients en France et en Europe, 24 h en jours ouvrés français). H2 à 2.25rem (sur l'échelle).
- « Inclus » en 2 colonnes sur grand écran (au lieu de 4).
- Barre CTA collante mobile (`landing-sticky-cta.tsx`, `md:hidden`, sites web seulement) : visible quand le héros, le formulaire et le footer sont tous hors écran (IntersectionObserver). `inert` quand masquée, au-dessus du bandeau cookies via `--consent-h`. CTA tracké `${source}_sticky_form`.
- Focus des radios du formulaire rapide : `tailwind-merge` 3 (règles Tailwind v4) supprimait la classe `outline`, donc aucun anneau visible. Remplacé par des propriétés arbitraires `[outline:2px_solid_…]` + `[outline-offset:2px]` (mesuré : solid 2px). Correctif de fond possible : épingler `tailwind-merge` v2, compatible Tailwind 3.4.
- `text-wrap: balance` sur h1 à h3 (globals.css).
- Vérification : typecheck, lint, check:copy, Vitest 160/160 ; navigateur à 390, 1024 et 1440 sans débordement horizontal ; barre collante masquée en haut et au formulaire, visible au milieu ; axe WCAG A/AA propre sur les deux landings sites web et sur la landing applications, à 390 et à 1440 ; `npm run verify` OK (194 pages) ; Playwright `--workers=2` : 122 passés, 1 échec isolé (`/fr/work/pick4me`, page de compilation à froid, repassé au second essai), 13 ignorés.
- Non vérifié / à décider : `liveUrl` de Manteigaria (`manteigaria-redesign.vercel.app`) renvoie 404 `DEPLOYMENT_NOT_FOUND` ; photo du fondateur toujours absente ; question CMS (aucune affirmation sans fait de Rayan).

### 2026-11-03 (avant / après : 4 refontes concept de petits commerces, Manteigaria retiré du comparateur)

- `ConceptGallery` (`src/components/landing/concept-gallery.tsx`, données `src/content/concepts.ts`) : choix de l'exemple, curseur avant / après (vrai `input type=range`, clavier, anneau de focus), badge « Photos d'illustration » sur l'après, légende « Refonte concept réalisée par le studio, non commandée par X. Avant : capture du site actuel le 3 novembre 2026. Après : textes repris uniquement du site de X, photos d'illustration libres de droits. » Affiché sur la page sites web (« À quoi ressemble votre maquette ») et sur Réalisations (section `#refontes-concept`, après le portfolio).
- 4 exemples (maquettes fournies par Rayan, JPG dans ~/Downloads, sans source HTML) : Fromagerie de l'Abbaye (Vergaville, Webnode), Atelier Dedieu (Villeurbanne, Webnode 2012), Brasserie Ploegmans (Bruxelles, WordPress.com), La Cormorandière (Broons, Google Sites). Faits des maquettes vérifiés un par un sur leurs propres sites le 2026-11-02/03 (historique, fromages, horaires, label Maître Artisan et février 1992, chambres et 4 épis, citation ELLE du 10 juillet 2018).
- Corrections appliquées à l'image Ploegmans (non vérifiable sur leur site) : retiré « Mise à jour chaque matin, ici même » sur l'ardoise et « qui change chaque jour » dans le chapô. « Sur rendez-vous » (Dedieu) hors du cadre affiché, non corrigé dans la maquette complète.
- Avant recapturés par le studio en 1440×900 ; portable et e-mail personnels de Dedieu floutés. Après = haut 1440×900 des maquettes complètes. Fichiers : `public/realisations/concepts/<slug>-{before,after}.webp`. Pas de version mobile fournie.
- Manteigaria : retiré du comparateur (site actuel moderne, avant / après peu parlant) ; `liveUrl` mort (`manteigaria-redesign.vercel.app`, 404) supprimé de la fiche ; l'étude de cas reste.
- Trois concepts antérieurs (Bouillon Julien, Deyrolle, Café de Flore) refusés par Rayan : ne pas reproposer.
- Vérification : typecheck, lint, check:copy, Vitest 161/161 (test : avant et après présents pour chaque concept), `npm run verify` OK (194 pages), Playwright `--workers=2` 123 passés / 0 échec / 13 ignorés, axe WCAG A/AA propre sur sites web FR/EN, applications et Réalisations FR/EN à 390 et 1440, aucun débordement horizontal.
- Risque assumé par Rayan : petits commerces nommés sans accord. Retirer un exemple = supprimer son entrée dans `CONCEPTS` et ses 2 webp.

### 2026-11-03 (comparateur avant / après V2, Fromagerie v2)

- Fromagerie : nouvelle maquette fournie par Rayan (`~/Downloads/fromagerie-abbaye-v2`, HTML + photos Unsplash). Copie de travail dans `.impeccable/concepts/fromagerie-v2/` (non commitée) avec une correction : « dans le Saulnois » remplacé par « dans la région » (texte exact du site). Rendu 1440×900, section suivante masquée pour un cadre propre. Faits revérifiés : fin du XIXe siècle Camembert et Port-Salut, Carré du Père Antoine affiné à la Mirabelle.
- `ConceptGallery` refondu (V2, même export, mêmes appelants) : index à gauche sur grand écran (l'entrée active s'ouvre sur « Ce qui change »), rangée défilante sur téléphone ; comparateur dans un cadre de navigateur dont la barre d'adresse affiche la vraie adresse de l'ancien site tant que l'avant domine ; glisser n'importe où sur l'image (`touch-pan-y`, le défilement vertical reste libre), poignée `role="slider"` au clavier (flèches, Page, Début/Fin), boutons Avant / Comparer / Après ; balayage unique au changement d'exemple (désactivé en mouvement réduit) ; « photos d'illustration » intégré à l'étiquette « Après ».
- `concepts.ts` : champs `oldSite` (outil de l'ancien site) et `changes` (ce que change la maquette, description de la maquette seulement).
- V1 conservée pour comparaison : `.impeccable/tmp/ba/concept-gallery.v1.tsx`, captures `v1-*.png` / `v2c-*.png`, montage `v1-vs-v2.png`.
- Vérification : typecheck, lint, check:copy, Vitest 161/161, interactions testées (changement d'exemple, flèches, Fin, bouton Après, glisser souris) à 1440 et 390 sans débordement, axe WCAG A/AA propre (sites web FR/EN, applications, Réalisations FR/EN, 390 et 1440), `npm run verify` OK (194 pages), Playwright `--workers=2` 123 passés / 0 échec / 13 ignorés.
- Décision de Rayan (2026-11-03) : V2 refusée, retour à la V1 (onglets + curseur). Champs `oldSite` / `changes` retirés. Code V2 gardé hors dépôt : `.impeccable/tmp/ba/concept-gallery.v2.tsx`. La Fromagerie v2 reste.

### 2026-11-03 (passage à Tailwind CSS 4, branche `chore/tailwind-v4`)

- Tailwind 3.4 → 4.3 (outil officiel `@tailwindcss/upgrade`) : `tailwind.config.ts` supprimé, thème dans `globals.css` (`@theme inline`), PostCSS via `@tailwindcss/postcss`, classes renommées dans 68 fichiers. `tailwind-merge` 3.7 (aligné sur Tailwind 4, ce qui règle le décalage v3/v4 signalé plus haut ; le focus des radios repasse en classes normales).
- Pièges corrigés après l'outil : (1) `@theme` simple résout `--color-rs-*: var(--rs-*)` une seule fois à la racine, donc les bandes de nuit (`.rs-theme-dark`) perdaient leurs couleurs : `@theme inline` obligatoire ; (2) variables next/font renommées `--rs-font-sans` / `--rs-font-serif` (l'outil avait créé `--font-sans: var(--font-sans)`, circulaire) et `body` pointe directement dessus ; (3) tout le CSS maison placé dans `@layer utilities` après les utilitaires générés (en v4, le CSS hors couche battrait tous les utilitaires) ; (4) préflight v3 conservé : curseur pointeur sur les boutons, placeholders gray-400 ; (5) `hover:` restreint à `(hover: hover) and (pointer: fine)` par `@custom-variant`, comme `hoverOnlyWhenSupported`.
- Différences assumées : un `leading-*` écrit l'emporte désormais sur l'interligne intégré d'un `md:text-*` (en v3 la taille responsive l'écrasait), donc titres d'affichage 1 à 5 px plus serrés au-dessus de `md`, conformes aux valeurs écrites ; `divide-y` / `space-y` posent bordure ou marge sur l'élément précédent (rendu identique) ; colonnes de tableaux à ±2 px.
- Vérification : captures pleine page de 19 pages à 1440 et 390 comparées au pixel avec une copie v3 (worktree temporaire, port 3001) : mobile identique sur 17 pages, écarts restants expliqués élément par élément ; menu mobile et focus clavier identiques ; typecheck, lint, check:copy, Vitest 161/161, `npm run verify` OK (194 pages), Playwright `--workers=2` 123 passés / 0 échec / 13 ignorés.

### 2026-12-16 (service « Application créée avec l'IA », branche `feat/ai-built-app-review`)

- Huitième service `ai-built-app` : `/fr/services/application-creee-avec-ia` et `/en/services/ai-built-app-review` (contenu `src/content/services/ai-built-app.ts`). Offre : bilan en mots simples d'une application créée avec Lovable, Bolt, Cursor ou Claude Code, puis réparations sur devis. Aucun prix public, aucune preuve client avancée.
- `ServiceRecord.useCasesTitle` (facultatif) remplace le titre « Ce que nous construisons » quand il ne convient pas (ici « Ce que je vérifie »).
- Ajouté à `/services` (groupe « Pour lancer un produit »), au menu du footer et au sitemap ; tests registre et site-routes mis à jour. Images : `/images/notebook.webp` (existante).
- Politique de confidentialité FR/EN : la prospection couvre aussi le bilan d'applications existantes et les emails écrits individuellement (Gmail, opposition par simple réponse). Date propre à cette page (`PRIVACY_UPDATED`).
- Vérification : lint, typecheck, check:copy, Vitest 161/161, build avec polices de remplacement (Google Fonts inaccessible dans l'environnement), page inspectée à 1280 et 390 sans débordement ni erreur JS. Playwright non lancé.

### 2026-12-16 (accueil : accès au service « Application créée avec l'IA », branche `feat/home-ai-built-app-link`)

- Héros : lien texte sous le CTA (« Application déjà créée avec l'IA ? Faites-la vérifier avant d'accueillir vos clients »), suivi `hero_ai_built_app`. Les deux parcours et le devis restent les choix principaux.
- Section services de l'accueil : nouvelle ligne « Application créée avec l'IA » après « Applications & SaaS ».
- Position du CTA du héros inchangée à 390 (bas à y=703) ; le nouveau lien est sous la bannière cookies au premier chargement sur mobile (y=727 à 770).
- Vérification : lint, typecheck, check:copy, Vitest 163/163, build avec polices de remplacement, captures à 1440, 1024 et 390 FR/EN sans débordement. Playwright complet `--workers=2` : 122 passés / 13 ignorés / 1 échec (`motion.spec.ts`, délai de 5 s au premier chargement d'une page en dev), repassé 3 fois sur 3 isolément.

### 2026-12-19 (racine en français par défaut, landings locales hors index, menu, branche `feat/seo-root-fr-local-noindex`)

- `/` : `/fr` par défaut (Googlebot sans `Accept-Language`, langues hors fr/en), `/en` seulement si le navigateur classe l'anglais avant le français (`preferredLocaleFromHeader`, poids `q` pris en compte). Changement assumé : `en-US,en,fr` va désormais sur `/en`, `de` seul va sur `/fr`.
- `x-default` → version FR partout (`src/lib/seo.ts`, `src/app/sitemap.ts`). Remplace la décision du 2026-11-02 (x-default → EN).
- 70 landings `/site/[secteur]/[ville]` : `noindex, follow`, retirées du sitemap (94 URL), toujours en ligne en 200 et autorisées dans `robots.ts` (sinon Google ne lirait pas le `noindex`).
- Menu du header (bureau et mobile) : cinquième lien « App créée avec l'IA » / « AI-built app ». L'accueil avait déjà le lien (héros et section services).
- Domaine nu vérifié en production : `https://rayanstudios.com/*` → 308 vers `https://www.rayanstudios.com/*`, chemin et paramètres conservés (réglage Vercel, rien dans le code). `http://` sans www fait deux 308 (https puis www).
- Vérification : lint, typecheck, check:copy, Vitest 173/173, scripts 127 passés / 1 ignoré, build 196 pages, redirections et balises contrôlées sur le build, menu mesuré de 320 à 1440 sans débordement. Playwright sur le build : 129 passés / 13 ignorés / 2 délais dépassés (axe sur `/fr`, machine chargée), repassés 4 fois sur 4 isolément.

### 2026-12-19 (racine `/` en 308 vers `/fr`, branche `fix/root-308-french`)

- Constat (Search Console) : `/fr` non indexé, Google retenait `https://www.rayanstudios.com/` comme canonique à cause de la redirection temporaire (307).
- `/` : 308 vers `/fr` par défaut (Googlebot, français, autres langues), 307 vers `/en` seulement si le navigateur classe l'anglais avant le français. En-têtes `Vary: Accept-Language` et `Cache-Control: private, no-store` : ni navigateur ni cache partagé ne peut servir une langue à la place de l'autre.
- Piège : `middleware.ts` était à la racine du dépôt alors que l'app est dans `src/`, donc Next ne l'a jamais compilé (manifeste vide). La redirection venait de `src/app/(default)/page.tsx`, qui ne peut pas envoyer `Vary`. Les deux sont remplacés par `src/app/(default)/route.ts`.
- `docs/seo-search-console-checklist.md`, section 2 : adresses en `www`.
- Branches mergées supprimées en local et sur GitHub : `feat/seo-root-fr-local-noindex`, `docs/search-console-checklist`.
- Paramètres de campagne conservés : `/?utm_source=…` → `/fr?utm_source=…` (avant, ils étaient perdus).
- Plus de signal vers la racine nue sur les pages indexables : `<link rel="author">` → page Rayan Sekkat dans la langue de la page (`siteAuthors`), `WebSite.url` → `/fr` sur les deux accueils (un seul site, une seule adresse), adresse du studio dans les données des services, articles et page CRA → `/fr` ou `/en`. Restent volontairement : les 70 landings en `noindex` et les anciennes pages déjà redirigées. Les `@id` (`/#studio`, `/#website`) sont des identifiants, ne pas les changer.
- Vérification : lint, typecheck, check:copy, Vitest 189/189, scripts 127 passés / 1 ignoré, build 196 pages, en-têtes contrôlés sur le build en alternant les langues, Playwright 137 passés / 13 ignorés (un test de cette branche attendait `%20`, Next écrit `+` : corrigé et repassé). À confirmer après déploiement : en-têtes et cache sur Vercel.

### 2026-12-19 (reprise d'application IA, logiciels PME, origine des demandes, DocExtract, branche `feat/lovable-takeover-lead-source`)

- Décisions de Rayan : premier diagnostic gratuit limité à un échange de 15 à 20 minutes ; analyse approfondie et corrections payantes, sur devis, sans prix public. Aucun chiffre de performance DocExtract sans sa validation. URL inchangées.
- `ai-built-app` : page recentrée sur la reprise d'applications Lovable, Bolt et Cursor ; l'audit reste en intention secondaire (cas 08, étape 2, FAQ). Le libellé du header ne change pas (largeur mesurée) ; footer et accueil alignés.
- `applications` : page recentrée sur les logiciels sur mesure et applications métier pour PME. Le SaaS et les startups restent sur `/fr/developpement-application-saas`. Un test impose des titres SEO différents entre services et landings.
- `ServiceRecord.cta` (libellé, note, type de devis) et `ServiceRecord.relatedProjects` (liens vers les études de cas), facultatifs. Devis : type `takeover`, présélectionné par `?type=takeover`.
- Origine des demandes (`src/lib/lead-origin.ts`) : première page, page du formulaire, source, UTM, dernier CTA, joints aux trois formulaires et affichés dans l'email. Mémoire de la page uniquement, ni cookie ni stockage, aucun envoi sans formulaire. Du site référent, seul le nom de domaine est transmis. Limite : un rechargement complet efface cette mémoire (on ne remonte alors que d'une page).
- Politique de confidentialité FR/EN : section « Origine des demandes ». Toute modification de `lead-origin.ts` doit y être reportée. Mention courte sous les trois formulaires (`FormPrivacyNote`).
- DocExtract : étude de cas limitée aux fonctions vérifiées dans le produit. Captures remplacées par le site actuel, sans chiffre (`docextract-accueil.webp`), anciens fichiers supprimés.
- Vérification : lint, typecheck, check:copy, Vitest 211/211, scripts 127 passés / 1 ignoré, build 196 pages, Playwright sur le build 139 passés / 13 ignorés (tests réservés à l'autre format d'écran), 8 pages inspectées à 1440 et 390 sans débordement ni erreur console. Non vérifié : réception réelle d'un email Brevo.

### 2026-12-19 (étude de cas client Rachel English, branche `feat/rachel-english-case-study`)

- Accord du client transmis par Rayan le 2026-12-19. Premier site client du portfolio : `/fr/work/rachel-english`, `/en/work/rachel-english` (`src/content/projects/rachel-english.ts`, `kind: "mission"`).
- Faits contrôlés sur le site en ligne. Ne jamais publier les chiffres du client (audience, demandes, avis, tarifs) ; un test le vérifie. Captures : page d'accueil seulement, aucun portrait de l'équipe.
- Une mission avec `liveUrl` montre une vraie interface : le texte alternatif « Schéma simplifié » ne s'applique plus qu'aux missions sans site.
- Reprise sur Réalisations, sur la landing sites web (en premier, libellé « Mission client ») et sur le service `web` (`relatedProjects`). Libellé de cette ligne : « Réalisations dans ce domaine : ».
- Vérification : lint, typecheck, check:copy, Vitest 216/216, build 198 pages, Playwright sur le build 139 passés / 13 ignorés, pages inspectées à 1440 et 390 FR/EN sans débordement.

### 2026-12-19 (comparaison avant/après Rachel English, branche `feat/rachel-english-before-after`)

- Accord du client pour montrer son ancien site, transmis par Rayan le 2026-12-19.
- Curseur de `ConceptGallery` extrait dans `src/components/ui/before-after.tsx`. Champ optionnel `beforeAfter` d'un projet : la comparaison remplace l'image d'ouverture de `ProjectSummaryPage`.
- Captures réelles et datées (Wix le 3 décembre 2026, site en ligne le 19), recadrées sur les 610 premiers pixels à 1440. Pas de paire mobile : la capture étroite de Wix vient d'une fenêtre d'ordinateur réduite, pas d'un téléphone. Ne pas l'utiliser.
- Les sept pages de formation existaient déjà sur l'ancien site : écrire « refaites », jamais « créées ».
- Vérification : lint, typecheck, check:copy, Vitest 218/218, build 198 pages, Playwright 139 passés / 13 ignorés, curseur contrôlé au clavier à 1440 et 390 FR/EN.

### 2026-12-20 (lien vers la page Services, branche `fix/services-internal-links`)

- `/fr/services` et `/en/services` ne recevaient aucun lien interne. Ajout de « Tous les services » / « All services » dans le pied de page (`src/content/navigation.ts`), chemin dans `servicesPath` (`src/lib/site-routes.ts`), test dans `site-footer.test.tsx`.
- Vérification : lint, typecheck, check:copy, Vitest 220/220, build 198 pages, Playwright 139 passés / 13 ignorés, lien présent dans le HTML servi de six pages FR/EN.

### 2026-12-20 (provenance des visites dans GA4, branche `fix/ga4-event-source`)

- Constat : dans GA4, la plupart des visites avaient pour source un nom de bouton du site (`site_header`, `service_applications`). Les événements envoyaient un paramètre `source`, que GA4 prend pour la source de la visite.
- `trackEvent` (`src/lib/analytics.ts`) l'envoie désormais sous le nom `event_source`. Les composants gardent leur propriété `source` ; l'origine des demandes (`lead-origin.ts`) ne change pas.
- Les visites déjà enregistrées ne sont pas corrigées. À vérifier dans GA4 quelques jours après le déploiement.
