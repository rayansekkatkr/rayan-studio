import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ConceptGallery } from "@/components/landing/concept-gallery";
import { CONCEPTS } from "@/content/concepts";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ src, alt }: React.ImgHTMLAttributes<HTMLImageElement>) => <img src={src} alt={alt} />,
}));

describe("concept gallery", () => {
  it("recentres the divider and keeps the uncommissioned notice when another concept is picked", () => {
    const { container } = render(<ConceptGallery locale="fr" />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "20" } });
    fireEvent.click(screen.getByRole("button", { name: new RegExp(CONCEPTS[1].name) }));
    expect(screen.getByRole("slider", { name: `Comparer avant et après, ${CONCEPTS[1].name}` })).toHaveValue("50");
    expect(container.textContent).toContain(`non commandée par ${CONCEPTS[1].name}`);
    expect(container.textContent).toContain("Photos d'illustration");
  });
});
