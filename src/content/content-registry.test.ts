import { describe, expect, it } from "vitest";
import { FEATURED_PROJECTS, PROJECTS, getProject } from "@/content/projects";
import { SERVICES, getService } from "@/content/services";

function allStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(allStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(allStrings);
  return [];
}

describe("content registries", () => {
  it("keeps the exact approved featured work order", () => {
    expect(FEATURED_PROJECTS.map((project) => project.key)).toEqual([
      "pick4me",
      "pont-facturx",
      "goodcall",
    ]);
  });

  it("registers the nine real project surfaces currently available", () => {
    expect(PROJECTS.map((project) => project.key)).toEqual([
      "pick4me",
      "pont-facturx",
      "goodcall",
      "ops-knowledge-agent",
      "ci-cd-platform",
      "product-infrastructure",
      "docextract",
      "rachel-english",
      "manteigaria",
    ]);
    expect(getProject("ops-knowledge-agent")?.kind).toBe("demo");
    expect(getProject("ci-cd-platform")?.kind).toBe("mission");
    expect(getProject("pick4me")?.heroImage).toBe("/realisations/pick4me.webp");
    expect(getProject("manteigaria")?.kind).toBe("concept");
  });

  it("registers exactly the eight approved services", () => {
    expect(SERVICES.map((service) => service.key)).toEqual([
      "applications",
      "mvp",
      "backends",
      "automation",
      "ai",
      "web",
      "devops",
      "ai-built-app",
    ]);
  });

  it("contains no public em dash copy", () => {
    const strings = allStrings({ PROJECTS, SERVICES });
    expect(strings.filter((text) => text.includes("—"))).toEqual([]);
  });
});

describe("service positioning", () => {
  it("gives every service and both landings their own search title", async () => {
    const { LANDINGS } = await import("@/content/landings");
    for (const locale of ["fr", "en"] as const) {
      const titles = [
        ...SERVICES.map((service) => service.seo[locale].title),
        LANDINGS.applications[locale].seo.title,
        LANDINGS.websites[locale].seo.title,
      ];
      expect(new Set(titles).size, locale).toBe(titles.length);
    }
  });

  it("says what is free and what is paid on the AI-built app page, without any price", () => {
    const service = getService("ai-built-app");
    expect(service.approach.fr.join(" ")).toMatch(/gratuit.*15 à 20 minutes.*sur devis/);
    expect(service.approach.en.join(" ")).toMatch(/Free.*15 to 20 minutes.*quote/);
    expect(JSON.stringify(service)).not.toMatch(/[€$£]|\bEUR\b/);
  });
});

describe("accent highlights", () => {
  it("are exact substrings of the text they colour", () => {
    for (const service of SERVICES) {
      for (const locale of ["fr", "en"] as const) {
        const highlight = service.problemHighlight?.[locale];
        if (highlight) expect(service.problem[locale]).toContain(highlight);
      }
    }
    for (const project of PROJECTS) {
      for (const locale of ["fr", "en"] as const) {
        const highlight = project.challengeHighlight?.[locale];
        if (highlight) expect(project.challenge[locale][0]).toContain(highlight);
      }
    }
  });
});

describe("concept before / after", () => {
  it("ships the before and after image of every concept", async () => {
    const { existsSync } = await import("node:fs");
    const { CONCEPTS } = await import("@/content/concepts");
    expect(CONCEPTS.length).toBeGreaterThan(0);
    for (const concept of CONCEPTS) {
      for (const variant of ["before", "after"]) {
        expect(existsSync(`public/realisations/concepts/${concept.slug}-${variant}.webp`), `${concept.slug}-${variant}`).toBe(true);
      }
    }
  });
});
