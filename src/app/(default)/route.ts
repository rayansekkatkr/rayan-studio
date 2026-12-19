import { preferredLocaleFromHeader } from "@/lib/i18n";

/**
 * "/" has no page of its own. French is its permanent home (308): with a temporary redirect
 * Google kept "/" as the canonical URL and left /fr out of the index. English stays temporary
 * (307): it depends on the browser, not on the address.
 *
 * A route handler rather than a page, because a page cannot send Vary.
 */
export function GET(request: Request) {
  const locale = preferredLocaleFromHeader(request.headers.get("accept-language"));
  return new Response(null, {
    status: locale === "fr" ? 308 : 307,
    headers: {
      // Keeps the campaign parameters (utm_source, gclid).
      Location: `/${locale}${new URL(request.url).search}`,
      Vary: "Accept-Language",
      // Browsers keep a 308 for good by default, and no shared cache may serve one language to all.
      "Cache-Control": "private, no-store",
    },
  });
}
