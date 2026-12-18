// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readKey, sitemapUrls, toUrls } from "../../scripts/indexnow.mjs";

describe("IndexNow", () => {
  it("has one key file that contains its own name", () => {
    expect(readKey()).toMatch(/^[0-9a-f]{32}$/);
  });

  it("turns paths into URLs of this site, once each", () => {
    expect(toUrls(["/fr", "/fr", "https://www.rayanstudios.com/en"])).toEqual([
      "https://www.rayanstudios.com/fr",
      "https://www.rayanstudios.com/en",
    ]);
  });

  it("refuses a page of another site", () => {
    expect(() => toUrls(["https://example.com/fr"])).toThrow(/not a page/);
  });

  it("reads the addresses of a sitemap", () => {
    expect(sitemapUrls("<url><loc>https://www.rayanstudios.com/fr?a=1&amp;b=2</loc></url>")).toEqual([
      "https://www.rayanstudios.com/fr?a=1&b=2",
    ]);
  });
});
