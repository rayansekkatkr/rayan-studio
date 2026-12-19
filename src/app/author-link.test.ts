// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { getSiteUrl } from "@/lib/brand";
import { metadata as defaultMetadata } from "./(default)/layout";
import { generateMetadata } from "./(localized)/[locale]/layout";

vi.mock("next/font/google", () => ({
  Inter_Tight: () => ({ variable: "" }),
  Instrument_Serif: () => ({ variable: "" }),
}));

// Next prints it as <link rel="author">: the founder's page, not "/", which only redirects.
describe("author link", () => {
  it.each(["fr", "en"])("points to the founder's page in the language of the page (%s)", async (locale) => {
    const { authors } = await generateMetadata({ params: Promise.resolve({ locale }) });
    expect(authors).toEqual([{ name: "Rayan Sekkat", url: `${getSiteUrl()}/${locale}/studio/rayan-sekkat` }]);
  });

  it("points to the French page on the pages without a locale", () => {
    expect(defaultMetadata.authors).toEqual([{ name: "Rayan Sekkat", url: `${getSiteUrl()}/fr/studio/rayan-sekkat` }]);
  });
});
