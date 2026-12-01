import { Resend } from "resend";
import { contactInfo } from "@/data/contact";
import {
  formatQuoteBriefEmailText,
  quoteBriefSubject,
  validateQuoteBrief,
  type QuoteBriefSubmitPayload,
} from "@/lib/quote-form";

function quoteToAddresses(): string[] {
  const fromEnv = process.env.QUOTE_TO_EMAIL;
  if (fromEnv?.trim()) {
    return fromEnv
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [...contactInfo.emails];
}

function quoteFromAddress(): string {
  return (
    process.env.QUOTE_FROM_EMAIL?.trim() ??
    "HBX Foods <onboarding@resend.dev>"
  );
}

export async function POST(request: Request) {
  let body: QuoteBriefSubmitPayload;
  try {
    body = (await request.json()) as QuoteBriefSubmitPayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (body.botcheck?.trim()) {
    return Response.json({ ok: true });
  }

  const fields = {
    fullName: body.fullName ?? "",
    company: body.company ?? "",
    email: body.email ?? "",
    phone: body.phone ?? "",
    product: body.product ?? "",
    form: body.form ?? "",
    volume: body.volume ?? "",
    destination: body.destination ?? "",
    notes: body.notes ?? "",
  };

  const validated = validateQuoteBrief(fields);
  if (!validated.ok) {
    return Response.json({ ok: false, error: validated.message }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey?.trim()) {
    return Response.json(
      {
        ok: false,
        error:
          "Quote email is not configured yet. Please use info@hbxfoods.com or WhatsApp.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const to = quoteToAddresses();
  const replyTo = fields.email.trim();

  const { error } = await resend.emails.send({
    from: quoteFromAddress(),
    to,
    replyTo,
    subject: quoteBriefSubject(fields),
    text: formatQuoteBriefEmailText(fields),
  });

  if (error) {
    console.error("[api/quote] Resend error:", error);
    return Response.json(
      { ok: false, error: "We could not send your quote brief. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}