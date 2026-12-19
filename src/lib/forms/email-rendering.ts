import { BRAND, getSiteUrl } from "@/lib/brand";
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

/** Site colours (globals.css), inlined because mail clients ignore stylesheets. */
const C = {
  bg: "#f2f1ed",
  surface: "#ffffff",
  subtle: "#ebe9e4",
  fg: "#0e0e10",
  muted: "#646469",
  accent: "#5957d9",
  dark: "#09090c",
  darkFg: "#f7f7f4",
  darkMuted: "#a2a2aa",
  border: "#dcdad5",
};
const FONT = "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif";

/** PNG, not SVG: Gmail and Outlook do not display SVG images. */
export const EMAIL_LOGO_PATH = "/email/logo-rayan-studio.png";

type Row = [label: string, value: string];

function rowsHtml(rows: Row[]): string {
  return rows
    .map(
      ([label, value], index) => `
          <tr>
            <td style="padding:10px 0;${index > 0 ? `border-top:1px solid ${C.border};` : ""}width:150px;vertical-align:top;font:600 12px/18px ${FONT};letter-spacing:0.04em;text-transform:uppercase;color:${C.muted};">${escapeHtml(label)}</td>
            <td style="padding:10px 0;${index > 0 ? `border-top:1px solid ${C.border};` : ""}vertical-align:top;font:400 15px/22px ${FONT};color:${C.fg};">${escapeHtml(value)}</td>
          </tr>`,
    )
    .join("");
}

function section(title: string, inner: string): string {
  return `
      <tr>
        <td style="padding:28px 32px 0 32px;">
          <p style="margin:0 0 6px 0;font:600 12px/16px ${FONT};letter-spacing:0.08em;text-transform:uppercase;color:${C.accent};">${escapeHtml(title)}</p>
          ${inner}
        </td>
      </tr>`;
}

type Layout = {
  kicker: string;
  title: string;
  rows: Row[];
  messageLabel: string;
  message: string;
  origin: LeadOrigin | undefined;
  replyEmail: string;
  replyName: string;
  replySubject: string;
};

function renderLayout(layout: Layout): string {
  const siteUrl = getSiteUrl();
  const logoUrl = `${siteUrl}${EMAIL_LOGO_PATH}`;
  const origin = originRows(layout.origin);
  const mailto = `mailto:${encodeURIComponent(layout.replyEmail)}?subject=${encodeURIComponent(`Re: ${layout.replySubject}`)}`;
  const message = escapeHtml(layout.message).replaceAll("\n", "<br/>");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(layout.title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.bg};">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.surface};border:1px solid ${C.border};border-radius:14px;overflow:hidden;">
      <tr>
        <td style="background:${C.dark};padding:22px 32px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="vertical-align:middle;padding-right:12px;"><img src="${escapeHtml(logoUrl)}" width="36" height="36" alt="" style="display:block;border:0;border-radius:6px;"></td>
              <td style="vertical-align:middle;font:800 18px/22px ${FONT};letter-spacing:-0.02em;color:${C.darkFg};">${escapeHtml(BRAND.name)}</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:32px 32px 0 32px;">
          <p style="margin:0 0 8px 0;font:600 12px/16px ${FONT};letter-spacing:0.08em;text-transform:uppercase;color:${C.accent};">${escapeHtml(layout.kicker)}</p>
          <h1 style="margin:0;font:700 24px/30px ${FONT};letter-spacing:-0.02em;color:${C.fg};">${escapeHtml(layout.title)}</h1>
        </td>
      </tr>
      ${section(
        "Contact",
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rowsHtml(layout.rows)}</table>`,
      )}
      ${section(
        layout.messageLabel,
        `<div style="margin-top:6px;padding:16px 18px;background:${C.bg};border-left:3px solid ${C.accent};border-radius:6px;font:400 15px/23px ${FONT};color:${C.fg};">${message}</div>`,
      )}
      ${
        origin.length > 0
          ? section(
              "Origine de la demande",
              `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rowsHtml(origin)}</table>`,
            )
          : ""
      }
      <tr>
        <td style="padding:28px 32px 32px 32px;">
          <a href="${escapeHtml(mailto)}" style="display:inline-block;background:${C.accent};color:#ffffff;text-decoration:none;font:600 15px/20px ${FONT};padding:13px 22px;border-radius:8px;">Répondre à ${escapeHtml(layout.replyName)}</a>
        </td>
      </tr>
      <tr>
        <td style="background:${C.subtle};padding:16px 32px;font:400 12px/18px ${FONT};color:${C.muted};">
          Demande reçue via le formulaire de <a href="${escapeHtml(siteUrl)}" style="color:${C.muted};">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>. Répondre à cet e-mail écrit directement à la personne.
        </td>
      </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

const ORIGIN_LABELS: Record<keyof LeadOrigin, string> = {
  landingPage: "Première page visitée",
  conversionPage: "Page du formulaire",
  source: "Source",
  campaign: "Campagne (UTM)",
  cta: "Dernier bouton cliqué",
};

/** Only what is known is listed; nothing at all when the origin is missing. */
function originRows(origin: LeadOrigin | undefined): Row[] {
  return (Object.keys(ORIGIN_LABELS) as Array<keyof LeadOrigin>).flatMap((field) => {
    const value = origin?.[field];
    return value ? [[ORIGIN_LABELS[field], value] as Row] : [];
  });
}

function originText(origin: LeadOrigin | undefined): string[] {
  const rows = originRows(origin);
  return rows.length > 0 ? ["", "Origine de la demande:", ...rows.map(([label, value]) => `${label}: ${value}`)] : [];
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

  const htmlContent = renderLayout({
    kicker: "Nouvelle demande de contact",
    title: value.subject,
    rows: [
      ["Nom", value.name],
      ["Email", value.email],
      ["Langue", value.locale.toUpperCase()],
    ],
    messageLabel: "Message",
    message: value.message,
    origin: value.origin,
    replyEmail: value.email,
    replyName: value.name,
    replySubject: value.subject,
  });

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

  const htmlContent = renderLayout({
    kicker: "Nouvelle demande de projet",
    title: value.company ? `${value.company}, projet ${value.projectType}` : `Projet ${value.projectType}`,
    rows: [
      ["Nom", value.name],
      ["Entreprise", value.company],
      ["Email", value.email],
      ["Type", value.projectType],
      ["État du projet", value.stage],
      ["Timing", value.timing],
      ["Budget", budget],
      ["Langue", value.locale.toUpperCase()],
    ],
    messageLabel: "Objectif",
    message: value.objective,
    origin: value.origin,
    replyEmail: value.email,
    replyName: value.name,
    replySubject: subject,
  });

  return { subject, textContent, htmlContent, tags: ["lead-rayan-studio-project"] };
}
