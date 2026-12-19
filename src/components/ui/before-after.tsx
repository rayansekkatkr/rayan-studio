"use client";

import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Capture = { src: string; alt: string };

/**
 * Before / after comparison: drag (or arrow-key) the divider.
 * The range input is the real control, so keyboard and screen readers get it for free.
 */
export function BeforeAfter({
  locale,
  name,
  before,
  after,
  afterNote,
  priority,
  className,
  imageClassName = "object-top",
}: {
  locale: Locale;
  name: string;
  before: Capture;
  after: Capture;
  /** Short notice laid over the "after" side. */
  afterNote?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const fr = locale === "fr";
  const [split, setSplit] = useState(50);
  const image = { fill: true, priority, sizes: "(min-width: 1280px) 74rem, 94vw", className: cn("object-cover", imageClassName) };

  return (
    <div className={cn("relative aspect-8/5 select-none overflow-hidden border border-(--rs-border) bg-(--rs-border)", className)}>
      <Image {...image} src={before.src} alt={before.alt} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
        <Image {...image} src={after.src} alt={after.alt} />
        {afterNote ? <span className="absolute bottom-3 right-3 bg-black/75 px-2 py-1 text-xs text-white">{afterNote}</span> : null}
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.25)]"
        style={{ left: `${split}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm font-bold text-black shadow-md">
          ↔
        </span>
      </span>
      <span aria-hidden className="pointer-events-none absolute left-3 top-3 bg-black/75 px-2 py-1 text-xs font-semibold text-white">
        {fr ? "Avant" : "Before"}
      </span>
      <span aria-hidden className="pointer-events-none absolute right-3 top-3 bg-black/75 px-2 py-1 text-xs font-semibold text-white">
        {fr ? "Après" : "After"}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label={fr ? `Comparer avant et après, ${name}` : `Compare before and after, ${name}`}
        aria-valuetext={fr ? `${100 - split} % de la version après visible` : `${100 - split}% of the after version visible`}
        className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <span aria-hidden className="pointer-events-none absolute inset-0 hidden outline-solid outline-2 -outline-offset-2 outline-(--rs-accent-fg) peer-focus-visible:block" />
    </div>
  );
}
