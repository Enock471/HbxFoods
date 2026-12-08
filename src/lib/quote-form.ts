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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatQuoteBriefEmailText(fields: QuoteBriefFields): string {
  return [
    "Quote brief from hbxfoods.com/contact",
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

export function formatQuoteBriefEmailHtml(fields: QuoteBriefFields): string {
  const rows = [
    ["Name", fields.fullName],
    fields.company.trim() ? ["Company", fields.company.trim()] : null,
    ["Reply-to email", fields.email],
    ["Phone", fields.phone],
    ["Product / chapter", fields.product],
    ["Form", fields.form || "—"],
    ["Required quantity", fields.volume],
    ["Destination", fields.destination],
    ["Notes", fields.notes || "—"],
  ].filter((row): row is [string, string] => row !== null);

  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;font-weight:600;vertical-align:top;color:#233b24">${escapeHtml(label)}</td><td style="padding:6px 0;color:#3d5644">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#233b24"><p style="margin:0 0 16px">New quote brief from <strong>hbxfoods.com</strong></p><table style="border-collapse:collapse">${body}</table><p style="margin:16px 0 0;font-size:13px;color:#6a7f6c">Reply directly to this thread — the customer&apos;s email is in Reply-to.</p></body></html>`;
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