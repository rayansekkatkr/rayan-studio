import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/navigation/site-footer";

vi.mock("next/navigation", () => ({ usePathname: () => "/fr" }));

describe("site footer", () => {
  it.each([
    ["fr", "Tous les services"],
    ["en", "All services"],
  ] as const)("links to the services index in %s, which no other page does", (locale, name) => {
    render(<SiteFooter locale={locale} />);
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", `/${locale}/services`);
  });
});
