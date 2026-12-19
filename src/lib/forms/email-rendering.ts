import { BRAND } from "@/lib/brand";
import type { ContactSubmission, LeadOrigin, ProjectSubmission } from "./types";

export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

type RenderedEmail = {
  subject: string;
  textContent: string;
  htmlContent: string;
  tags: string[];
};

function htmlField(label: string, value: string, multiline = false): string {
  const safe = multiline ? escapeHtml(value).replaceAll("\n", "<br/>") : escapeHtml(value);
  return `<p><strong>${label}:</strong>${multiline ? "<br/>" : " "}${safe}</p>`;
}

const ORIGIN_LABELS: Record<keyof LeadOrigin, string> = {
  landingPage: "Première page visitée",
  conversionPage: "Page du formulaire",
  source: "Source",
  campaign: "Campagne (UTM)",
  cta: "Dernier bouton cliqué",
};

/** Only what is known is listed; nothing at all when the origin is missing. */
function originRows(origin: LeadOrigin | undefined): Array<[string, string]> {
  return (Object.keys(ORIGIN_LABELS) as Array<keyof LeadOrigin>).flatMap((field) => {
    const value = origin?.[field];
    return value ? [[ORIGIN_LABELS[field], value] as [string, string]] : [];
  });
}

function originText(origin: LeadOrigin | undefined): string[] {
  const rows = originRows(origin);
  return rows.length > 0 ? ["", "Origine de la demande:", ...rows.map(([label, value]) => `${label}: ${value}`)] : [];
}

function originHtml(origin: LeadOrigin | undefined): string[] {
  const rows = originRows(origin);
  return rows.length > 0 ? ["<h3>Origine de la demande</h3>", ...rows.map(([label, value]) => htmlField(label, value))] : [];
}

export function renderContactEmail(value: ContactSubmission): RenderedEmail {
  const subject = `Contact - ${BRAND.name}: ${value.subject}`.slice(0, 200);

  const textContent = [
    `Nouveau message de contact ${BRAND.name}`,
    `Nom: ${value.name}`,
    `Email: ${value.email}`,
    `Sujet: ${value.subject}`,
    `Locale: ${value.locale}`,
    "",
    "Message:",
    value.message,
    ...originText(value.origin),
  ].join("\n");

  const htmlContent = [
    `<h2>Nouveau message de contact ${escapeHtml(BRAND.name)}</h2>`,
    htmlField("Nom", value.name),
    htmlField("Email", value.email),
    htmlField("Sujet", value.subject),
    htmlField("Locale", value.locale),
    htmlField("Message", value.message, true),
    ...originHtml(value.origin),
  ].join("\n");

  return { subject, textContent, htmlContent, tags: ["lead-rayan-studio-contact"] };
}

export function renderProjectEmail(value: ProjectSubmission): RenderedEmail {
  const subject = `Nouveau projet - ${BRAND.name}`;
  const budget = value.budget || (value.locale === "fr" ? "Non renseigné" : "Not provided");

  const textContent = [
    `Nouvelle demande de projet ${BRAND.name}`,
    `TYPE: ${value.projectType}`,
    `ÉTAT DU PROJET: ${value.stage}`,
    `TIMING: ${value.timing}`,
    `NOM: ${value.name}`,
    `ENTREPRISE: ${value.company}`,
    `EMAIL: ${value.email}`,
    `BUDGET: ${budget}`,
    `Locale: ${value.locale}`,
    "",
    "OBJECTIF:",
    value.objective,
    ...originText(value.origin),
  ].join("\n");

  const htmlContent = [
    `<h2>Nouvelle demande de projet ${escapeHtml(BRAND.name)}</h2>`,
    htmlField("Type", value.projectType),
    htmlField("État du projet", value.stage),
    htmlField("Timing", value.timing),
    htmlField("Nom", value.name),
    htmlField("Entreprise", value.company),
    htmlField("Email", value.email),
    htmlField("Budget", budget),
    htmlField("Locale", value.locale),
    htmlField("Objectif", value.objective, true),
    ...originHtml(value.origin),
  ].join("\n");

  return { subject, textContent, htmlContent, tags: ["lead-rayan-studio-project"] };
}
