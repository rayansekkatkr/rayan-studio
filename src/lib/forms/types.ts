import type { Locale } from "@/lib/i18n";

/** Where the request comes from. Every field is optional and declared by the browser. */
export type LeadOrigin = Partial<
  Record<"landingPage" | "conversionPage" | "source" | "campaign" | "cta", string>
>;

export type ContactSubmission = {
  locale: Locale;
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite?: string;
  origin?: LeadOrigin;
};

export type ProjectType = "application" | "mvp" | "website" | "automation" | "backend" | "devops" | "other";
export type ProjectStage = "idea" | "requirements" | "design" | "existing-product" | "in-development";
export type ProjectTiming = "asap" | "1-3-months" | "3-6-months" | "undefined";

export type ProjectSubmission = {
  locale: Locale;
  projectType: ProjectType;
  stage: ProjectStage;
  objective: string;
  timing: ProjectTiming;
  name: string;
  company: string;
  email: string;
  budget?: string;
  companyWebsite?: string;
  origin?: LeadOrigin;
};

export type ValidationErrorCode =
  | "INVALID_REQUEST"
  | "MISSING_FIELDS"
  | "INVALID_EMAIL"
  | "INVALID_PROJECT_TYPE"
  | "INVALID_STAGE"
  | "INVALID_TIMING";

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; code: ValidationErrorCode };
