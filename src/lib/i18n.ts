export type Locale = "fr" | "en";

export const SUPPORTED_LOCALES: Locale[] = ["fr", "en"];

export function normalizeLocale(input?: string): Locale {
  if (!input) return "en";
  return input.toLowerCase().startsWith("fr") ? "fr" : "en";
}

/**
 * Locale for a visitor arriving on "/": French by default, English only when the browser
 * ranks it above French. Crawlers without the header (Googlebot) and browsers that list
 * neither language land on the French site, which is also the hreflang x-default.
 */
export function preferredLocaleFromHeader(acceptLanguage: string | null | undefined): Locale {
  let preferred: Locale = "fr";
  let best = 0;
  for (const entry of (acceptLanguage ?? "").toLowerCase().split(",")) {
    const [tag, ...params] = entry.split(";").map((part) => part.trim());
    const language = SUPPORTED_LOCALES.find((locale) => locale === tag.split("-")[0]);
    const weight = Number(params.find((param) => param.startsWith("q="))?.slice(2) ?? 1);
    if (language && weight > best) {
      preferred = language;
      best = weight;
    }
  }
  return preferred;
}

export function isEnglish(locale: Locale) {
  return locale === "en";
}
