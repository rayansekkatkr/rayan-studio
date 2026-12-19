import { expect, test } from "@playwright/test";
import { declineAnalytics } from "./fixtures";

// Analytics is declined on purpose: the origin travels with the request, not through a tracker.
test("a request carries the first page, the campaign and the button used", async ({ page }) => {
  await declineAnalytics(page);
  let body: { subject?: string; origin?: Record<string, string> } = {};
  await page.route("**/api/contact", async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
  });

  await page.goto("/fr/services/application-creee-avec-ia?utm_source=linkedin&utm_medium=post", {
    referer: "https://www.linkedin.com/",
  });
  await page.getByRole("link", { name: "Demander un premier diagnostic gratuit" }).first().click();
  await expect(page).toHaveURL(/\/fr\/devis-gratuit\?type=takeover$/);
  await expect(page.getByRole("radio", { name: "Reprise d'application IA" })).toBeChecked();

  await page.getByLabel(/^Nom/).fill("Rayan Test");
  await page.getByLabel(/^Email/).fill("rayan@example.com");
  await page.getByLabel(/^Votre besoin/).fill("Application Lovable bloquée.");
  await page.getByRole("button", { name: "Demander mon diagnostic gratuit" }).click();
  await expect(page.getByRole("heading", { name: "Demande envoyée, merci." })).toBeVisible();

  expect(body.subject).toBe("Diagnostic gratuit · Reprise d'application IA");
  expect(body.origin).toEqual({
    landingPage: "/fr/services/application-creee-avec-ia",
    conversionPage: "/fr/devis-gratuit",
    source: "www.linkedin.com",
    campaign: "utm_source=linkedin, utm_medium=post",
    cta: "Demander un premier diagnostic gratuit (service_hero_free_quote, service_ai-built-app)",
  });
  const stored = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage), cookie: document.cookie }));
  expect(stored.local.filter((key) => !key.startsWith("rayan_cookie_consent"))).toEqual([]);
  expect(JSON.stringify(stored)).not.toContain("linkedin");
});
