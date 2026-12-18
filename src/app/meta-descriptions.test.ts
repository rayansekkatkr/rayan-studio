import { describe, expect, it, vi } from "vitest";
import { generateMetadata as insightCategory, generateStaticParams as insightCategoryParams } from "./(localized)/[locale]/insights/[category]/page";
import { generateMetadata as studio, generateStaticParams as studioParams } from "./(localized)/[locale]/studio/[slug]/page";
import { generateMetadata as work, generateStaticParams as workParams } from "./(localized)/[locale]/work/[slug]/page";
import { metadata as legalEn } from "./(localized)/[locale]/legal/page";
import { metadata as privacyEn } from "./(localized)/[locale]/privacy/page";
import { metadata as termsEn } from "./(localized)/[locale]/terms/page";
import { metadata as termsFr } from "./(default)/cgv/page";
import { metadata as legalFr } from "./(default)/mentions-legales/page";
import { metadata as privacyFr } from "./(default)/politique-confidentialite/page";

vi.mock("server-only", () => ({}));

// Bing asks for 150 to 160 characters and reports anything much shorter as an error.
const MIN_LENGTH = 130;

async function collect(): Promise<Array<[string, string]>> {
  const pages: Array<[string, string]> = [
    ["en/legal", String(legalEn.description)],
    ["en/privacy", String(privacyEn.description)],
    ["en/terms", String(termsEn.description)],
    ["cgv", String(termsFr.description)],
    ["mentions-legales", String(legalFr.description)],
    ["politique-confidentialite", String(privacyFr.description)],
  ];
  for (const params of insightCategoryParams()) {
    const { description } = await insightCategory({ params: Promise.resolve(params) });
    pages.push([`${params.locale}/insights/${params.category}`, String(description)]);
  }
  for (const params of studioParams()) {
    const { description } = await studio({ params: Promise.resolve(params) });
    pages.push([`${params.locale}/studio/${params.slug}`, String(description)]);
  }
  for (const params of workParams()) {
    const { description } = await work({ params: Promise.resolve(params) });
    pages.push([`${params.locale}/work/${params.slug}`, String(description)]);
  }
  return pages;
}

describe("meta descriptions", () => {
  it("are long enough for search engines", async () => {
    const pages = await collect();
    expect(pages.length).toBeGreaterThan(30);
    const short = pages.filter(([, text]) => text.length < MIN_LENGTH).map(([path, text]) => `${path}: ${text.length}`);
    expect(short).toEqual([]);
  });

  it("are different on every page", async () => {
    const texts = (await collect()).map(([, text]) => text);
    expect(new Set(texts).size).toBe(texts.length);
  });
});
