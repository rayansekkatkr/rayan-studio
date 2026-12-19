import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getLegalDocument } from "@/content/legal";

// The visit is kept in module memory: each test loads a fresh copy, like a full page load.
async function load(path: string, referrer = "") {
  window.history.replaceState(null, "", path);
  vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
  vi.resetModules();
  return import("@/lib/lead-origin");
}

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});
afterEach(() => vi.restoreAllMocks());

describe("lead origin", () => {
  it("keeps the first page while the visitor moves to the form, with the last button used", async () => {
    const { rememberLanding, rememberCta, leadOrigin } = await load("/fr/services/application-creee-avec-ia", "https://www.google.com/");
    rememberLanding();
    rememberCta("Voir les réalisations (a)");
    rememberCta("Demander un premier diagnostic gratuit (b)");
    window.history.pushState(null, "", "/fr/devis-gratuit?type=takeover");
    rememberLanding();

    expect(leadOrigin()).toEqual({
      landingPage: "/fr/services/application-creee-avec-ia",
      conversionPage: "/fr/devis-gratuit",
      source: "www.google.com (moteur de recherche)",
      cta: "Demander un premier diagnostic gratuit (b)",
    });
  });

  it("reads campaign parameters and ignores every other parameter", async () => {
    const { leadOrigin } = await load(
      "/fr?utm_source=linkedin&utm_medium=post&utm_campaign=reprise&gclid=abc123&email=someone@example.com",
      "https://www.linkedin.com/feed/update/secret",
    );
    const origin = leadOrigin();
    expect(origin.landingPage).toBe("/fr");
    expect(origin.campaign).toBe("utm_source=linkedin, utm_medium=post, utm_campaign=reprise");
    expect(origin.source).toBe("www.linkedin.com");
    expect(JSON.stringify(origin)).not.toMatch(/abc123|someone@example|secret/);
  });

  it("does not present a webmail of a search engine as a search", async () => {
    const { leadOrigin } = await load("/fr", "https://mail.google.com/mail/u/0/");
    expect(leadOrigin().source).toBe("mail.google.com");
  });

  it("says when the source is unknown", async () => {
    const { leadOrigin } = await load("/en");
    expect(leadOrigin().source).toBe("Accès direct ou source inconnue");
  });

  it("starts from the previous page of the site after a full page load", async () => {
    // Legal pages and local landings live under another root layout: the memory is lost there.
    const { leadOrigin } = await load("/fr/contact", `${window.location.origin}/site/restaurant/paris?utm_source=maps`);
    expect(leadOrigin()).toEqual({
      landingPage: "/site/restaurant/paris",
      conversionPage: "/fr/contact",
      campaign: "utm_source=maps",
    });
  });

  it("stores nothing on the visitor's device", async () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    const { rememberLanding, rememberCta, leadOrigin } = await load("/fr?utm_source=x", "https://www.bing.com/");
    rememberLanding();
    rememberCta("Bouton");
    leadOrigin();
    expect(setItem).not.toHaveBeenCalled();
    expect(document.cookie).toBe("");
  });

  it.each(["fr", "en"] as const)("is described in the %s privacy policy", (locale) => {
    const html = renderToStaticMarkup(<>{getLegalDocument("privacy", locale).sections.map((section) => <div key={section.heading}>{section.body}</div>)}</>);
    expect(html).toContain("utm_");
  });
});
