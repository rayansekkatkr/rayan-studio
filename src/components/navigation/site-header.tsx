"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { getPrimaryNav } from "@/content/navigation";
import type { Locale } from "@/lib/i18n";
import { quotePath } from "@/lib/site-routes";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";

const MOBILE_MENU_ID = "mobile-site-menu";

type SiteHeaderProps = {
  locale: Locale;
  /** Foreground contrast for the transparent top state, set by the page hosting the header. */
  topTheme?: "light" | "dark";
  /** Where the quote button goes. Pages with the quote form on them point to it (e.g. "#devis"). */
  quoteHref?: string;
};

export function SiteHeader({ locale, topTheme = "light", quoteHref }: SiteHeaderProps) {
  const quoteTarget = quoteHref ?? quotePath(locale);
  const fr = locale === "fr";
  const links = getPrimaryNav(locale);
  const pathname = usePathname() ?? "";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y >= 24);
      setHidden(y > 120 && y > lastScrollY.current);
      lastScrollY.current = y;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || !mobileOpen) return;
      setMobileOpen(false);
      mobileButtonRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;
  // Once the page scrolls, the bar detaches into a floating bar. The open
  // mobile menu keeps the full-width bar it is anchored to.
  const floating = scrolled && !mobileOpen;
  const inverse = topTheme === "dark" && !solid;

  return (
    <header
      // A keyboard user tabbing back into the nav must see it (WCAG 2.4.11).
      onFocus={() => setHidden(false)}
      data-top-theme={topTheme}
      data-surface={solid ? "solid" : "transparent"}
      data-floating={floating ? "true" : "false"}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-200 ease-rs",
        floating && "px-3 pt-3",
        hidden && !mobileOpen && "-translate-y-[calc(100%+3rem)]",
      )}
    >
      <div
        className={cn(
          // Only colours transition: height, padding and blur snap instead of animating during scroll.
          "relative transition-colors duration-150",
          floating
            ? "mx-auto max-w-[min(var(--rs-container),76rem)] border border-(--rs-border) bg-(--rs-header-surface) shadow-[0_16px_40px_-24px_rgba(11,11,14,0.45)] backdrop-blur-md"
            : solid
              ? "border-b border-(--rs-border) bg-(--rs-header-surface) backdrop-blur-sm"
              : "bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-(--rs-container) items-center justify-between",
            floating ? "h-14 pl-6 pr-2.5" : "h-16 px-5 md:px-8",
          )}
        >
          <Link
            href={`/${locale}`}
            className={cn("flex items-center gap-2.5 text-lg font-extrabold tracking-[-0.02em]", inverse ? "text-(--rs-dark-fg)" : "text-rs-fg")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={inverse ? "/brand/logo-rayan-studio-light.svg" : "/brand/logo-rayan-studio.svg"} alt="" width={19} height={22} />
            Rayan Studio
          </Link>

          <nav aria-label={fr ? "Navigation principale" : "Main navigation"} className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors duration-150",
                    current
                      ? inverse
                        ? "text-(--rs-dark-accent-fg)"
                        : "text-rs-accent-fg"
                      : inverse
                        ? "text-(--rs-dark-fg) hover:text-(--rs-dark-muted)"
                        : "text-rs-fg hover:text-rs-accent-fg",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <LanguageSwitch locale={locale} tone={inverse ? "inverse" : "default"} />
            <TrackedLink
              href={quoteTarget}
              event={{ ctaId: "nav_free_quote", source: "site_header", destination: quoteTarget, locale }}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors duration-150",
                inverse
                  ? "bg-(--rs-dark-fg) text-(--rs-dark) hover:bg-rs-accent active:bg-rs-accent-hover active:text-(--rs-dark-fg) active:duration-0 hover:text-(--rs-dark-fg)"
                  : "bg-rs-fg text-rs-bg hover:bg-rs-accent active:bg-rs-accent-hover active:text-(--rs-dark-fg) active:duration-0",
              )}
            >
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-(--rs-live)" />
              {fr ? "Devis gratuit" : "Free quote"}
            </TrackedLink>
          </div>

          <button
            ref={mobileButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={mobileOpen ? (fr ? "Fermer le menu" : "Close menu") : fr ? "Ouvrir le menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className={cn("inline-flex h-10 w-10 items-center justify-center lg:hidden", inverse ? "text-(--rs-dark-fg)" : "text-rs-fg")}
          >
            {mobileOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <MobileMenu
          id={MOBILE_MENU_ID}
          locale={locale}
          links={links}
          onClose={() => setMobileOpen(false)}
          toggleRef={mobileButtonRef}
          quoteHref={quoteTarget}
        />
      ) : null}
    </header>
  );
}
