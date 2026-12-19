import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HomePage } from "@/components/home/home-page";
import { getSiteUrl } from "@/lib/brand";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />,
}));

describe("HomePage", () => {
  it("renders the approved homepage section order", () => {
    const { container } = render(<HomePage locale="fr" />);
    const ids = Array.from(container.querySelectorAll("[data-home-section]"), (node) => node.id);
    expect(ids).toEqual(["hero", "statement", "founder", "services", "next-steps", "final-cta"]);
  });

  it.each([
    ["fr", "/fr/services/application-creee-avec-ia"],
    ["en", "/en/services/ai-built-app-review"],
  ] as const)("links the %s hero and services list to the AI-built app review", (locale, href) => {
    const { container } = render(<HomePage locale={locale} />);
    expect(container.querySelectorAll(`#hero a[href="${href}"]`)).toHaveLength(1);
    expect(container.querySelectorAll(`#services a[href="${href}"]`)).toHaveLength(1);
  });

  it.each(["fr", "en"] as const)("declares /fr as the home of the website in the %s structured data", (locale) => {
    const { container } = render(<HomePage locale={locale} />);
    const data = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent!);
    const website = data["@graph"].find((node: { "@type": string }) => node["@type"] === "WebSite");
    expect(website.url).toBe(`${getSiteUrl()}/fr`);
  });

  it("names the founder and the four studio products once, each linked to its case study", () => {
    const { container } = render(<HomePage locale="fr" />);
    expect(container.textContent).toContain("Rayan Sekkat");
    const links = Array.from(container.querySelectorAll("[data-home-products] a"), (a) => [a.textContent, a.getAttribute("href")]);
    expect(links.map(([, href]) => href)).toEqual([
      "/fr/work/pick4me",
      "/fr/work/pont-facturx",
      "/fr/work/goodcall",
      "/fr/work/docextract",
    ]);
    // Demos, missions and concepts stay on the work page.
    expect(container.textContent).not.toMatch(/Manteigaria|Ops Knowledge|STMicroelectronics/);
  });
});
