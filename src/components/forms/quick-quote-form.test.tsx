import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { QuickQuoteForm } from "@/components/forms/quick-quote-form";

afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

describe("QuickQuoteForm", () => {
  it.each([
    ["fr", "Reprise d'application IA", "Demander mon diagnostic gratuit", "Diagnostic gratuit · Reprise d'application IA"],
    ["en", "AI-built app takeover", "Request my free assessment", "Free assessment · AI-built app takeover"],
  ] as const)("turns into the free assessment request from the %s AI-built app page", async (locale, radio, button, subject) => {
    window.history.replaceState(null, "", "/?type=takeover");
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();

    render(<QuickQuoteForm locale={locale} source="quote_page" readTypeFromUrl />);
    expect(screen.getByRole("radio", { name: radio })).toBeChecked();
    await user.type(screen.getByLabelText(/^(Nom|Name)/), "Rayan");
    await user.type(screen.getByLabelText(/^Email/), "rayan@example.com");
    await user.type(screen.getByLabelText(/^(Votre besoin|Your need)/), "Lovable");
    await user.click(screen.getByRole("button", { name: button }));

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.subject).toBe(subject);
    expect(body.origin).toMatchObject({ conversionPage: "/" });
  });
});
