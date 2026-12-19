"use client";

import { useState } from "react";
import { BeforeAfter } from "@/components/ui/before-after";
import { CONCEPT_CAPTURE_DATE, CONCEPTS } from "@/content/concepts";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Before / after of concept redesigns: pick a business, then compare. */
export function ConceptGallery({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const [index, setIndex] = useState(0);
  const concept = CONCEPTS[index];
  const src = (variant: "before" | "after") => `/realisations/concepts/${concept.slug}-${variant}.webp`;

  return (
    <div className="mt-8">
      <div role="group" aria-label={fr ? "Choisir un exemple" : "Choose an example"} className="flex flex-wrap gap-2">
        {CONCEPTS.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "border px-4 py-2.5 text-left text-sm transition-colors duration-150",
              i === index
                ? "border-rs-fg bg-rs-fg text-rs-bg"
                : "border-(--rs-border) hover:border-rs-fg active:bg-(--rs-border)",
            )}
          >
            <span className="block font-semibold">{item.name}</span>
            <span className={cn("block text-xs", i === index ? "opacity-75" : "text-rs-muted")}>
              {item.sector[locale]} · {item.place}
            </span>
          </button>
        ))}
      </div>

      {/* The key remounts the comparison, so the divider is centred again for each concept. */}
      <BeforeAfter
        key={concept.slug}
        className="mt-6"
        locale={locale}
        name={concept.name}
        before={{ src: src("before"), alt: fr ? `Page d'accueil actuelle du site ${concept.name}` : `Current ${concept.name} home page` }}
        after={{
          src: src("after"),
          alt: fr ? `Maquette concept de la page d'accueil ${concept.name}` : `Concept mockup of the ${concept.name} home page`,
        }}
        afterNote={fr ? "Photos d'illustration" : "Illustrative photos"}
      />
      <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-rs-muted">
        {fr
          ? `Refonte concept réalisée par le studio, non commandée par ${concept.name}. Avant : capture du site actuel le ${CONCEPT_CAPTURE_DATE.fr}. Après : textes repris uniquement du site de ${concept.name}, photos d'illustration libres de droits.`
          : `Concept redesign by the studio, not commissioned by ${concept.name}. Before: capture of the current website on ${CONCEPT_CAPTURE_DATE.en}. After: copy taken only from ${concept.name}'s own website, royalty-free illustrative photos.`}
      </p>
    </div>
  );
}
