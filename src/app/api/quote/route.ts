import { Resend } from "resend";
import { contactInfo } from "@/data/contact";
import {
  formatQuoteBriefEmailHtml,
  formatQuoteBriefEmailText,
  quoteBriefSubject,
  validateQuoteBrief,
  type QuoteBriefSubmitPayload,
} from "@/lib/quote-form";

function quoteToAddresses(): string[] {
  const required = [...contactInfo.emails];
  const fromEnv = process.env.QUOTE_TO_EMAIL?.trim();
  if (!fromEnv) return required;

  const extra = fromEnv
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return [...new Set([...required, ...extra])];
}

function quoteFromAddress(): string {
  return (
    process.env.QUOTE_FROM_EMAIL?.trim() ??
    "HBX Foods <onboarding@resend.dev>"
  );
}

function fromUsesResendSandbox(from: string): boolean {
  return from.includes("onboarding@resend.dev");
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

  const from = quoteFromAddress();
  if (fromUsesResendSandbox(from)) {
    console.warn(
      "[api/quote] QUOTE_FROM_EMAIL uses Resend sandbox (onboarding@resend.dev). " +
        "Verify hbxfoods.com in Resend and set QUOTE_FROM_EMAIL to that domain so mail reaches info@hbxfoods.com.",
    );
  }

  const resend = new Resend(apiKey);
  const to = quoteToAddresses();
  const replyTo = fields.email.trim();

  const { data, error } = await resend.emails.send({
    from,
    to,
    replyTo,
    subject: quoteBriefSubject(fields),
    text: formatQuoteBriefEmailText(fields),
    html: formatQuoteBriefEmailHtml(fields),
  });

  if (error) {
    console.error("[api/quote] Resend error:", error);
    return Response.json(
      { ok: false, error: "We could not send your quote brief. Please try again." },
      { status: 502 },
    );
  }

  if (!data?.id) {
    console.error("[api/quote] Resend returned no message id");
    return Response.json(
      { ok: false, error: "We could not confirm delivery. Please email info@hbxfoods.com directly." },
      { status: 502 },
    );
  }

  console.info("[api/quote] sent", { id: data.id, to });

  return Response.json({ ok: true });
}