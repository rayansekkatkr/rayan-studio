// @vitest-environment node
import { describe, expect, it } from "vitest";
import { GET } from "./(default)/route";

function visit(acceptLanguage?: string) {
  return GET(new Request("https://www.rayanstudios.com/", { headers: acceptLanguage ? { "Accept-Language": acceptLanguage } : {} }));
}

describe('root redirect "/"', () => {
  it.each([
    ["no Accept-Language (Googlebot)", undefined, 308, "/fr"],
    ["French", "fr-FR,fr;q=0.9,en;q=0.8", 308, "/fr"],
    ["English", "en-US,en;q=0.9", 307, "/en"],
    ["English before French", "en-US,en;q=0.9,fr;q=0.8", 307, "/en"],
    ["another language", "de-DE,de;q=0.9", 308, "/fr"],
  ])("%s", (_name, acceptLanguage, status, location) => {
    const response = visit(acceptLanguage);
    expect(response.status).toBe(status);
    expect(response.headers.get("location")).toBe(location);
  });

  it.each([
    ["fr", "/fr?utm_source=google&gclid=a%20b"],
    ["en", "/en?utm_source=google&gclid=a%20b"],
  ])("keeps the campaign parameters (%s)", (acceptLanguage, location) => {
    const request = new Request("https://www.rayanstudios.com/?utm_source=google&gclid=a%20b", {
      headers: { "Accept-Language": acceptLanguage },
    });
    expect(GET(request).headers.get("location")).toBe(location);
  });

  it.each([undefined, "fr", "en", "de"])("never shares the answer between languages (%s)", (acceptLanguage) => {
    const { headers } = visit(acceptLanguage);
    expect(headers.get("vary")).toBe("Accept-Language");
    expect(headers.get("cache-control")).toBe("private, no-store");
  });
});
