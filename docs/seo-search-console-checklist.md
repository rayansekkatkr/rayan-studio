# SEO Search Console Checklist

Derniere mise a jour: 2026-12-19

Objectif: rendre le SEO mesurable apres deploiement, verifier que Google peut crawler le site, puis suivre les pages qui commencent a recevoir des impressions.

## 1. Verification Google Search Console

1. Aller dans Google Search Console.
2. Ajouter une propriete pour `https://rayanstudios.com`.
3. Choisir la methode de verification par balise HTML.
4. Copier uniquement la valeur du `content`, par exemple:

```html
<meta name="google-site-verification" content="abc123" />
```

Valeur a garder: `abc123`.

5. Ajouter cette variable dans l'environnement de production:

```bash
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=abc123
```

6. Redeployer le site.
7. Verifier que la balise est presente dans le HTML:

```bash
curl -s https://rayanstudios.com/fr | grep "google-site-verification"
```

8. Retourner dans Search Console et cliquer sur verifier.

## 2. Sitemap Et Crawl

Soumettre ce sitemap dans Search Console:

```text
https://www.rayanstudios.com/sitemap.xml
```

Verifier aussi:

```bash
curl -I https://www.rayanstudios.com/robots.txt
curl -I https://www.rayanstudios.com/sitemap.xml
curl -s https://www.rayanstudios.com/robots.txt
```

Le `robots.txt` doit referencer le sitemap et ne pas bloquer les pages importantes.

## 3. Pages Prioritaires A Inspecter

Dans Search Console, utiliser "Inspection de l'URL" pour:

```text
https://www.rayanstudios.com/fr
https://www.rayanstudios.com/en
https://www.rayanstudios.com/fr/creation-site-internet
https://www.rayanstudios.com/fr/services/sites-web-refonte
https://www.rayanstudios.com/fr/developpement-application-saas
https://www.rayanstudios.com/fr/services/application-creee-avec-ia
https://www.rayanstudios.com/en/website-design
https://www.rayanstudios.com/en/services/premium-websites-redesign
https://www.rayanstudios.com/en/application-saas-development
https://www.rayanstudios.com/en/services/ai-built-app-review
```

Demander l'indexation uniquement pour les pages propres et utiles.

Ne pas demander l'indexation des 70 pages locales `/site/[metier]/[ville]`: elles sont volontairement en `noindex, follow` et absentes du sitemap depuis le 19 decembre 2026. Elles restent en ligne. Le statut "Exclue par la balise noindex" dans Search Console est donc normal pour ces pages. Ne pas les bloquer dans `robots.txt`, sinon Google ne peut plus lire le `noindex`.

## 4. Requetes A Suivre

FR:

```text
refonte site internet petite entreprise
creation site vitrine petite entreprise
site internet restaurant paris
site internet hotel paris
site vitrine commerce local
freelance refonte site internet
```

EN:

```text
website redesign small business
small business website design
website redesign for local business
restaurant website redesign
```

## 5. Rythme De Suivi

- Semaine 1: verifier l'indexation des pages principales et corriger les erreurs.
- Semaine 2: regarder les premieres impressions, meme sans clics.
- Semaine 4: renforcer les pages qui ont des impressions mais un CTR faible.
- Mois 2: creer du contenu d'autorite autour des requetes qui ressortent.

## 6. Signaux A Surveiller

- Pages decouvertes mais non indexees.
- Pages indexees mais sans impressions.
- Requetes avec impressions et position 8-30.
- CTR faible sur pages avec impressions.
- Pages locales trop proches ou jugees peu utiles.

## 7. Prochaine Phase Contenu

Quand Search Console remonte des impressions, prioriser:

1. Une page cas client detaillee Pick4Me.
2. Un guide "Combien coute une refonte de site pour petite entreprise ?".
3. Un guide "Checklist avant de refaire son site".
4. Une page "Refonte site internet restaurant".
5. Une page "Website redesign for small businesses".
