import type { LeadOrigin } from "@/lib/forms/types";

/**
 * Where a request comes from: first page, campaign, source and last button used.
 *
 * Kept in page memory only and sent only with a form the visitor submits. Never write it to a
 * cookie or to browser storage: that would need consent. Described in the privacy policy
 * (src/content/legal.tsx), to update with any change here.
 */
let landing: Pick<LeadOrigin, "landingPage" | "source" | "campaign"> | undefined;
let lastCta: string | undefined;

const SEARCH_ENGINE = /^(www\.|([a-z]{2}\.)?search\.)?(google|bing|duckduckgo|qwant|ecosia|yahoo|naver)\./;

export function rememberLanding() {
  if (landing) return;
  const here = new URL(window.location.href);
  const referrer = URL.canParse(document.referrer) ? new URL(document.referrer) : null;
  // Legal pages and local landings use another root layout, so moving from them reloads the page
  // and clears this memory. ponytail: goes back one page only, storage (with consent) if it matters.
  const internal = referrer?.host === here.host;
  const entry = internal && referrer ? referrer : here;

  landing = { landingPage: entry.pathname };
  const campaign = [...entry.searchParams]
    .filter(([key]) => /^utm_(source|medium|campaign|term|content)$/.test(key))
    .map(([key, value]) => `${key}=${value}`)
    .join(", ");
  if (campaign) landing.campaign = campaign;
  if (!internal) {
    landing.source = referrer
      ? `${referrer.hostname}${SEARCH_ENGINE.test(referrer.hostname) ? " (moteur de recherche)" : ""}`
      : "Accès direct ou source inconnue";
  }
}

export function rememberCta(label: string) {
  lastCta = label;
}

export function leadOrigin(): LeadOrigin {
  rememberLanding();
  return { ...landing, conversionPage: window.location.pathname, ...(lastCta ? { cta: lastCta } : {}) };
}
