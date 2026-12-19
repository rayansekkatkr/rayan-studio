import type { Locale } from "@/lib/i18n";
import { legalPath } from "@/lib/site-routes";

/** Shown under every form. Opens in a new tab: the French policy would reload the page and empty the form. */
export function FormPrivacyNote({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const fr = locale === "fr";
  return (
    <p className="mt-4 text-sm leading-relaxed text-rs-muted">
      {children}
      {fr
        ? "Vos informations servent à vous répondre. La provenance de votre visite est jointe à la demande. "
        : "Your information is used to answer you. The origin of your visit is attached to the request. "}
      <a
        href={legalPath(locale, "privacy")}
        target="_blank"
        rel="noopener"
        className="underline underline-offset-4 transition-colors duration-150 hover:text-rs-fg"
      >
        {fr ? "Confidentialité" : "Privacy"}
        <span className="sr-only">{fr ? " (nouvel onglet)" : " (new tab)"}</span>
      </a>
    </p>
  );
}
