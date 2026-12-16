/**
 * Validates public-facing editorial, contact, and canonical site URL variables.
 * In production (including `next build`), missing variables throw an explicit error
 * so incomplete deployments fail fast instead of publishing placeholder text or localhost URLs.
 */

export interface AboutIdentity {
  authorName: string;
  authorBio: string;
  contactPublicEmail: string;
  usingDevPlaceholders: boolean;
}

export interface ContactIdentity {
  contactPublicEmail: string;
  usingDevPlaceholder: boolean;
}

function getEnvValue(name: string): string {
  return process.env[name]?.trim() || "";
}

function isProductionEnv(): boolean {
  return process.env.NODE_ENV === "production";
}

export function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function getRequiredSiteUrl(): string {
  const rawSiteUrl = getEnvValue("NEXT_PUBLIC_SITE_URL");

  if (isProductionEnv() && !rawSiteUrl) {
    throw new Error(
      "Missing required production environment variable: NEXT_PUBLIC_SITE_URL. " +
        "Configure your canonical https:// URL before running next build."
    );
  }

  const candidate = (rawSiteUrl || "http://localhost:3000").replace(/\/+$/, "");
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid HTTP/HTTPS URL.");
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use http:// or https://.");
  }

  return candidate;
}

export function getRequiredAboutIdentity(): AboutIdentity {
  const authorName = getEnvValue("AUTHOR_NAME");
  const authorBio = getEnvValue("AUTHOR_BIO");
  const contactPublicEmail = getEnvValue("CONTACT_PUBLIC_EMAIL");

  const missing: string[] = [];
  if (!authorName) missing.push("AUTHOR_NAME");
  if (!authorBio) missing.push("AUTHOR_BIO");
  if (!contactPublicEmail) missing.push("CONTACT_PUBLIC_EMAIL");

  if (isProductionEnv() && missing.length > 0) {
    throw new Error(
      `Missing required production environment variable(s) for /about: ${missing.join(", ")}. ` +
        `Configure them in your deployment environment before running next build.`
    );
  }

  if (contactPublicEmail && !isValidEmailFormat(contactPublicEmail)) {
    throw new Error("CONTACT_PUBLIC_EMAIL must be a valid email address.");
  }

  return {
    authorName: authorName || "Author Name Placeholder (Development Mode)",
    authorBio: authorBio || "Short author background placeholder shown only in local development.",
    contactPublicEmail: contactPublicEmail || "Author contact email placeholder (development)",
    usingDevPlaceholders: missing.length > 0,
  };
}

export function getRequiredContactIdentity(): ContactIdentity {
  const contactPublicEmail = getEnvValue("CONTACT_PUBLIC_EMAIL");

  if (isProductionEnv() && !contactPublicEmail) {
    throw new Error(
      "Missing required production environment variable for /contact: CONTACT_PUBLIC_EMAIL. " +
        "Configure it in your deployment environment before running next build."
    );
  }

  if (contactPublicEmail && !isValidEmailFormat(contactPublicEmail)) {
    throw new Error("CONTACT_PUBLIC_EMAIL must be a valid email address.");
  }

  return {
    contactPublicEmail,
    usingDevPlaceholder: !contactPublicEmail,
  };
}
