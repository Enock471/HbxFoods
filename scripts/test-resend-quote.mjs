/**
 * Smoke test: sends a sample quote email via Resend.
 * Usage (from repo root): node --env-file=.env scripts/test-resend-quote.mjs
 */
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const to = process.env.QUOTE_TO_EMAIL ?? "info@hbxfoods.com";
const from =
  process.env.QUOTE_FROM_EMAIL ?? "HBX Foods <onboarding@resend.dev>";

if (!apiKey) {
  console.error("Missing RESEND_API_KEY in environment.");
  process.exit(1);
}

const resend = new Resend(apiKey);
const { data, error } = await resend.emails.send({
  from,
  to: to.split(",").map((item) => item.trim()),
  subject: "HBX quote API smoke test (from Resend)",
  text: "If you received this, /api/quote should work on deploy. Sender is onboarding@resend.dev so GoDaddy does not treat it as domain spoofing.",
});

if (error) {
  console.error(error);
  process.exit(1);
}

console.log("Sent:", data);