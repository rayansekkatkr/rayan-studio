import { describe, expect, it, vi } from "vitest";
import { generateMetadata, generateStaticParams } from "@/app/(default)/site/[sector]/[city]/page";
import { getAllLocalSeoCombos, localSeoCities, localSeoSectors } from "@/lib/local-seo";

vi.mock("next/font/google", () => ({
  Inter_Tight: () => ({ variable: "" }),
  Instrument_Serif: () => ({ variable: "" }),
}));

describe("local SEO preservation contract", () => {
  it("keeps the 70 pages online but out of the index, links followed", async () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(70);
    for (const param of params) {
      const { robots } = await generateMetadata({ params: Promise.resolve(param) });
      expect(robots, `${param.sector}/${param.city}`).toEqual({ index: false, follow: true });
    }
  });

  it("keeps exactly 7 sectors and 10 cities for 70 acquisition pages", () => {
    expect(localSeoSectors).toHaveLength(7);
    expect(localSeoCities).toHaveLength(10);
    expect(getAllLocalSeoCombos()).toHaveLength(70);
  });

  it("keeps every sector/city pair unique", () => {
    const paths = getAllLocalSeoCombos().map(
      ({ sector, city }) => `/site/${sector.slug}/${city.slug}`,
    );
    expect(new Set(paths).size).toBe(70);
  });
});
