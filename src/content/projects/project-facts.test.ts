import { describe, expect, it } from "vitest";
import { FEATURED_PROJECTS, getProject } from "@/content/projects";

function stringify(value: unknown) {
  return JSON.stringify(value);
}

describe("project evidence contract", () => {
  it("keeps the exact flagship order and next-project loop", () => {
    expect(FEATURED_PROJECTS.map((project) => project.key)).toEqual([
      "pick4me",
      "pont-facturx",
      "goodcall",
    ]);
    expect(getProject("pick4me")?.next).toBe("pont-facturx");
    expect(getProject("pont-facturx")?.next).toBe("goodcall");
    expect(getProject("goodcall")?.next).toBe("pick4me");
  });

  it("keeps Manteigaria explicitly non-commissioned", () => {
    const project = getProject("manteigaria");
    expect(project?.kind).toBe("concept");
    expect(`${project?.status?.fr} ${project?.status?.en}`.toLowerCase()).toMatch(
      /concept|non command|uncommissioned/,
    );
  });

  it("contains no em dash in public project content", () => {
    const content = stringify(FEATURED_PROJECTS);
    expect(content).not.toContain("—");
  });

  it("populates flagship case-study content", () => {
    for (const project of FEATURED_PROJECTS) {
      expect(project.challenge.fr.length, `${project.key} challenge fr`).toBeGreaterThan(0);
      expect(project.challenge.en.length, `${project.key} challenge en`).toBeGreaterThan(0);
      expect(project.solution.fr.length, `${project.key} solution fr`).toBeGreaterThan(0);
      expect(project.capabilities.length, `${project.key} capabilities`).toBeGreaterThan(0);
      expect(project.productUx.fr.length, `${project.key} productUx fr`).toBeGreaterThan(0);
      expect(project.engineering.fr.length, `${project.key} engineering fr`).toBeGreaterThan(0);
      expect(project.outcome.fr.length, `${project.key} outcome fr`).toBeGreaterThan(0);
      expect(project.gallery.length, `${project.key} gallery`).toBeGreaterThan(0);
      expect(project.technologies.length, `${project.key} technologies`).toBeGreaterThan(0);
    }
  });

  it("tells the DocExtract story from features only, without a performance figure", () => {
    const project = getProject("docextract");
    if (!project) throw new Error("DocExtract missing");
    for (const locale of ["fr", "en"] as const) {
      expect(project.challenge[locale].length, locale).toBeGreaterThan(0);
      expect(project.solution[locale].length, locale).toBeGreaterThan(0);
      expect(project.engineering[locale].length, locale).toBeGreaterThan(0);
      expect(project.outcome[locale].length, locale).toBeGreaterThan(0);
    }
    expect(project.capabilities.length).toBeGreaterThan(0);
    expect(stringify(project)).not.toMatch(/\d\s*%|\d+\s*(secondes?|seconds?|minutes?|heures?|hours?)\b/i);
  });

  it("presents Rachel English as client work, with its live site and no business figure", () => {
    const project = getProject("rachel-english");
    if (!project) throw new Error("Rachel English missing");
    expect(project.kind).toBe("mission");
    expect(project.liveUrl).toBe("https://www.rachelenglish-edu.com/");
    for (const locale of ["fr", "en"] as const) {
      expect(project.challenge[locale].length, locale).toBeGreaterThan(0);
      expect(project.outcome[locale].length, locale).toBeGreaterThan(0);
    }
    const { summary, challenge, solution, capabilities, engineering, outcome } = project;
    // Audience, enquiries, reviews and fees belong to the client.
    expect(stringify({ summary, challenge, solution, capabilities, engineering, outcome })).not.toMatch(
      /%|₩|€|\d+\s*(clics?|clicks?|visites?|visits?|avis|reviews?|élèves|students)/i,
    );
  });
});
