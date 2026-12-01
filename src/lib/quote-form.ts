import { contactInfo } from "@/data/contact";

export type QuoteBriefFields = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  form: string;
  volume: string;
  destination: string;
  notes: string;
};

/** POST body from the quote brief form (includes honeypot). */
export type QuoteBriefSubmitPayload = QuoteBriefFields & {
  botcheck?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function quoteBriefSubject(fields: QuoteBriefFields): string {
  return fields.company.trim()
    ? `HBX quote request — ${fields.company.trim()}`
    : `HBX quote request — ${fields.fullName.trim()}`;
}

export function formatQuoteBriefEmailText(fields: QuoteBriefFields): string {
  return [
    "Quote brief from hbxfoods.com/about",
    "",
    `Name: ${fields.fullName}`,
    fields.company.trim() ? `Company: ${fields.company.trim()}` : null,
    `Reply-to email: ${fields.email}`,
    fields.phone ? `Phone: ${fields.phone}` : null,
    "",
    `Product / chapter: ${fields.product}`,
    `Form: ${fields.form}`,
    `Required quantity: ${fields.volume}`,
    `Destination: ${fields.destination}`,
    "",
    fields.notes ? `Notes:\n${fields.notes}` : "Notes:",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

export function validateQuoteBrief(
  fields: QuoteBriefFields,
): { ok: true } | { ok: false; message: string } {
  if (!fields.fullName.trim()) {
    return { ok: false, message: "Please enter your name." };
  }
  if (!fields.email.trim() || !EMAIL_PATTERN.test(fields.email.trim())) {
    return { ok: false, message: "Please enter a valid work email." };
  }
  if (!fields.phone.trim()) {
    return { ok: false, message: "Please enter your phone number." };
  }
  if (!fields.product.trim()) {
    return { ok: false, message: "Please choose product and chapter." };
  }
  if (!fields.volume.trim()) {
    return { ok: false, message: "Please enter required quantity." };
  }
  if (!fields.destination.trim()) {
    return { ok: false, message: "Please enter destination country." };
  }
  if (fields.notes.length > 5000) {
    return { ok: false, message: "Notes are too long (max 5000 characters)." };
  }
  return { ok: true };
}

/** @deprecated Mailto fallback — form now uses POST /api/quote */
export function isValidQuoteBrief(fields: QuoteBriefFields): boolean {
  return validateQuoteBrief(fields).ok;
}

export function defaultQuoteToAddresses(): readonly string[] {
  return contactInfo.emails;
}