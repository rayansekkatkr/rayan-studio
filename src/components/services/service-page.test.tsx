import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ServicePage } from "@/components/services/service-page";
import { getService } from "@/content/services";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />,
}));

it("renders business need before engineering and technology", () => {
  const { container } = render(<ServicePage locale="fr" service={getService("applications")} />);
  const sections = Array.from(container.querySelectorAll("[data-service-section]"), (node) =>
    node.getAttribute("data-service-section"),
  );
  expect(sections).toEqual(["hero", "need", "use-cases", "approach", "engineering", "faq", "cta"]);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    /logiciel sur mesure/i,
  );
});

it.each([
  ["fr", "Demander un premier diagnostic gratuit", "/fr/devis-gratuit?type=takeover", /15 à 20 minutes/],
  ["en", "Request a free first assessment", "/en/free-quote?type=takeover", /15 to 20 minute call/],
] as const)("offers the free first assessment on the %s AI-built app page", (locale, label, href, duration) => {
  const { container } = render(<ServicePage locale={locale} service={getService("ai-built-app")} />);
  const links = screen.getAllByRole("link", { name: label });
  expect(links).toHaveLength(2); // hero and closing call to action
  for (const link of links) expect(link).toHaveAttribute("href", href);
  expect(container.querySelector('[data-service-section="hero"]')).toHaveTextContent(duration);
  expect(container.querySelector('[data-service-section="cta"]')).toHaveTextContent(duration);
});

it("keeps the free quote on the other services", () => {
  render(<ServicePage locale="fr" service={getService("devops")} />);
  for (const link of screen.getAllByRole("link", { name: "Demander un devis gratuit" })) {
    expect(link).toHaveAttribute("href", "/fr/devis-gratuit?type=app");
  }
});

it("backs the custom software page with the studio's own products", () => {
  render(<ServicePage locale="fr" service={getService("applications")} />);
  expect(screen.getByRole("link", { name: "DocExtract" })).toHaveAttribute("href", "/fr/work/docextract");
  expect(screen.getByRole("link", { name: "Pont Factur-X" })).toHaveAttribute("href", "/fr/work/pont-facturx");
});
