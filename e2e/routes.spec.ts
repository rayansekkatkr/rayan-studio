import { expect, test } from "@playwright/test";
// eslint-disable-next-line
import { LEGACY_REDIRECTS } from "../config/legacy-redirects.mjs";
import { getSiteUrl } from "../src/lib/brand";
import { getAllLocalSeoCombos } from "../src/lib/local-seo";
import { declineAnalytics } from "./fixtures";

type Redirect = { source: string; destination: string; permanent: boolean };
const redirects = LEGACY_REDIRECTS as Redirect[];

test.describe("local SEO routes", () => {
  test("all 70 local routes return 200, noindex, without redirecting", async ({ request }) => {
    const combos = getAllLocalSeoCombos();
    expect(combos).toHaveLength(70);
    for (const { sector, city } of combos) {
      const response = await request.get(`/site/${sector.slug}/${city.slug}`, {
        maxRedirects: 0,
      });
      expect(response.status(), `/site/${sector.slug}/${city.slug}`).toBe(200);
      const html = await response.text();
      expect(html, `/site/${sector.slug}/${city.slug}`).toContain('<meta name="robots" content="noindex, follow"/>');
      // The site-wide googlebot directive says "index": it must not survive on these pages.
      expect(html).not.toContain('name="googlebot"');
    }
  });

  test("representative local page renders the studio shell and local intent", async ({ page }) => {
    await declineAnalytics(page);
    await page.goto("/site/restaurant/paris");
    await expect(page.getByRole("banner").getByRole("link", { name: "Rayan Studio", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/restaurant/i);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Paris/);
    await expect(
      page.getByRole("link", { name: "Recevoir un diagnostic adapté à mon activité" }),
    ).toHaveAttribute("href", "/fr/demarrer-un-projet");
    await expect(page.getByText(/Contexte local à Paris/)).toBeVisible();
  });
});

test.describe("root language redirect", () => {
  // French is the permanent home of "/": Google then keeps /fr as the canonical page, not "/".
  const CASES: Array<[string, number, string]> = [
    ["", 308, "/fr"],
    ["de-DE,de;q=0.9", 308, "/fr"],
    ["fr-FR,fr;q=0.9,en;q=0.8", 308, "/fr"],
    ["en-US,en;q=0.9,fr;q=0.8", 307, "/en"],
  ];
  for (const [language, status, destination] of CASES) {
    test(`"/" with Accept-Language "${language}" goes to ${destination} (${status})`, async ({ request }) => {
      const response = await request.get("/", { maxRedirects: 0, headers: { "Accept-Language": language } });
      expect(response.status()).toBe(status);
      expect(response.headers()["vary"]).toMatch(/accept-language/i);
      expect(response.headers()["cache-control"]).toContain("no-store");
      expect(new URL(response.headers()["location"], "http://127.0.0.1:3000").pathname).toBe(destination);
    });
  }
});

test("the root redirect keeps the campaign parameters", async ({ request }) => {
  const response = await request.get("/?utm_source=google&utm_campaign=a%20b", { maxRedirects: 0, headers: { "Accept-Language": "fr" } });
  const { pathname, searchParams } = new URL(response.headers()["location"], "http://127.0.0.1:3000");
  expect(pathname).toBe("/fr");
  expect(Object.fromEntries(searchParams)).toEqual({ utm_source: "google", utm_campaign: "a b" });
});

test.describe("legacy redirects", () => {
  test("all 19 sources return 308 to their exact destination", async ({ request }) => {
    // 15 historical sources + 4 for the websites landing renamed on 2026-11-02.
    expect(redirects).toHaveLength(19);
    const sources = redirects.map((redirect) => redirect.source);
    expect(new Set(sources).size).toBe(19);

    for (const redirect of redirects) {
      expect(redirect.source.startsWith("/site/"), redirect.source).toBe(false);
      const response = await request.get(redirect.source, { maxRedirects: 0 });
      expect(response.status(), redirect.source).toBe(308);
      const location = response.headers()["location"];
      expect(location, redirect.source).toBeTruthy();
      expect(location.endsWith(redirect.destination), `${redirect.source} -> ${location}`).toBe(
        true,
      );
    }
  });

  test("no redirect chain exists", async ({ request }) => {
    const sources = new Set(redirects.map((redirect) => redirect.source));
    for (const redirect of redirects) {
      expect(sources.has(redirect.destination), redirect.destination).toBe(false);
      const response = await request.get(redirect.destination, { maxRedirects: 0 });
      expect(response.status(), redirect.destination).toBe(200);
    }
  });
});

test.describe("canonical route families", () => {
  const FAMILIES: string[] = [
    "/fr",
    "/en",
    "/fr/services/applications-web-saas",
    "/en/services/web-applications-saas",
    "/fr/services/ia-generative-entreprise",
    "/en/services/generative-ai-business",
    "/fr/studio/offres",
    "/en/studio/offers",
    "/fr/work/pick4me",
    "/en/work/pick4me",
    "/fr/insights/guides/preparer-projet-saas",
    "/en/insights/guides/prepare-saas-project",
    "/fr/contact",
    "/en/contact",
    "/fr/cyber-resilience-act",
    "/en/cyber-resilience-act",
    "/fr/insights/checklists/cra-declarer-faille-24h",
    "/en/insights/checklists/cra-24-hour-vulnerability-reporting-checklist",
  ];

  for (const route of FAMILIES) {
    test(`${route} returns 200 without redirect and never presents "/" as a page`, async ({ request }) => {
      const response = await request.get(route, { maxRedirects: 0 });
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).not.toContain(`href="${getSiteUrl()}"`);
      expect(html).not.toContain(`"url":"${getSiteUrl()}"`);
    });
  }
});
