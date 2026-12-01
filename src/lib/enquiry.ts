import { contactInfo } from "@/data/contact";

/** Primary inbox label (first desk). */
export const quoteInboxEmail = contactInfo.emails[0];

/** Quote brief delivery — shown on the form (both GoDaddy desks). */
export const quoteInboxEmailDisplay = contactInfo.emails.join(" · ");

/** Comma-separated list for mailto (quote brief → both desks). */
export const quoteInboxMailto = contactInfo.emails.join(",");

export function buildQuoteMailtoHref(options?: {
  categoryLabel?: string;
}): string {
  const subject = options?.categoryLabel
    ? `HBX quote request — ${options.categoryLabel}`
    : "HBX Foods — quote request";
  const chapterLine = options?.categoryLabel
    ? options.categoryLabel
    : "";
  const body = `Hello HBX Foods,

I would like a quote for the following:

Product / chapter: ${chapterLine}
Form (whole, ground, blend):
Approximate volume:
Destination country:

Notes:`;
  return `mailto:${quoteInboxEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppEnquiryHref(options?: {
  categoryLabel?: string;
}): string {
  const lines = [
    "Hello HBX Foods — I'd like to enquire.",
    options?.categoryLabel
      ? `Product / chapter: ${options.categoryLabel}`
      : "Product / chapter:",
    "Form (whole, ground, blend):",
    "Volume:",
    "Destination country:",
  ];
  const text = lines.join(" ");
  return `https://wa.me/${contactInfo.whatsapp.e164}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoHref(
  email: string,
  options?: { categoryLabel?: string },
): string {
  const subject = options?.categoryLabel
    ? `HBX enquiry — ${options.categoryLabel}`
    : "HBX Foods enquiry";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}