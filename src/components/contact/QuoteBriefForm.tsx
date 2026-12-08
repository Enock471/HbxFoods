"use client";

import { useEffect, useMemo, useState } from "react";
import { getCategoryLotBook } from "@/data/category-lots";
import {
  getCategoryBySlug,
  productCategories,
} from "@/data/product-categories";
import {
  validateQuoteBrief,
  type QuoteBriefFields,
} from "@/lib/quote-form";
import {
  categoryHasNamedLots,
  composeQuoteProduct,
  lotNeedsSpecificName,
} from "@/lib/quote-product";
import { quoteInboxEmailDisplay } from "@/lib/enquiry";
import { cn } from "@/lib/cn";

const emptyFields: QuoteBriefFields = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  form: "",
  volume: "",
  destination: "",
  notes: "",
};

function firstLotId(categorySlug: string): string {
  if (!categorySlug) return "";
  return getCategoryLotBook(categorySlug).lots[0]?.id ?? "";
}

const requiredKeys: (keyof QuoteBriefFields)[] = [
  "fullName",
  "email",
  "phone",
  "product",
  "volume",
  "destination",
];

type QuoteBriefFormProps = {
  id?: string;
  className?: string;
  initialCategorySlug?: string;
};

const fieldLine =
  "w-full border-0 border-b border-line bg-transparent px-0 py-2.5 font-sans text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/55 focus:border-gold focus:ring-0";

const selectLine = cn(
  fieldLine,
  "cursor-pointer appearance-none bg-canvas bg-[length:0.65rem] bg-[position:right_0.15rem_center] bg-no-repeat pr-6",
  "bg-[image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22%3E%3Cpath stroke=%22%23a87a35%22 stroke-width=%221.5%22 d=%22M1 1.5 6 6.5 11 1.5%22/%3E%3C/svg%3E')]",
);

export function QuoteBriefForm({
  id = "quote-brief",
  className,
  initialCategorySlug,
}: QuoteBriefFormProps) {
  const startSlug =
    initialCategorySlug && getCategoryBySlug(initialCategorySlug)
      ? initialCategorySlug
      : "";
  const [fields, setFields] = useState<QuoteBriefFields>(emptyFields);
  const [categorySlug, setCategorySlug] = useState(startSlug);
  const [lotId, setLotId] = useState(() => firstLotId(startSlug));
  const [productSpecific, setProductSpecific] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [botcheck, setBotcheck] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const lots = useMemo(() => {
    if (!categorySlug) return [];
    const book = getCategoryLotBook(categorySlug);
    const named = categoryHasNamedLots(categorySlug);
    if (named) {
      return [...book.lots, { id: "other", name: "Other (type below)" }] as const;
    }
    return book.lots;
  }, [categorySlug]);

  function chooseCategory(slug: string) {
    setCategorySlug(slug);
    setLotId(firstLotId(slug));
    setProductSpecific("");
    setError(null);
  }

  useEffect(() => {
    if (!categorySlug || lots.length === 0) return;
    if (!lots.some((lot) => lot.id === lotId)) {
      setLotId(lots[0]?.id ?? "");
      setProductSpecific("");
    }
  }, [categorySlug, lotId, lots]);

  const filledCount = useMemo(
    () =>
      requiredKeys.filter((key) => String(fields[key]).trim().length > 0).length,
    [fields],
  );

  function update<K extends keyof QuoteBriefFields>(
    key: K,
    value: QuoteBriefFields[K],
  ) {
    setFields((prev) => ({ ...prev, [key]: value }));
    setError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!categorySlug) {
      setError("Please choose a catalogue chapter.");
      return;
    }
    if (!lotId) {
      setError("Please choose a product from the list.");
      return;
    }
    if (
      lotNeedsSpecificName(categorySlug, lotId) &&
      productSpecific.trim().length === 0
    ) {
      setError("Please name the specific product you need.");
      return;
    }
    const product = composeQuoteProduct(categorySlug, lotId, productSpecific);
    const payload = { ...fields, product };
    const validation = validateQuoteBrief(payload);
    if (!validation.ok) {
      setError(validation.message);
      return;
    }

    setSending(true);
    setError(null);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, botcheck }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(
          data.error ??
            "We could not send your quote brief. Please try again or email us directly.",
        );
        return;
      }
      setSent(true);
      setFields(emptyFields);
      setCategorySlug("");
      setLotId("");
      setProductSpecific("");
      setBotcheck("");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      className={cn(
        "relative max-w-2xl overflow-hidden border border-gold/35 bg-canvas shadow-[0_20px_50px_-28px_rgb(35_59_36_/_0.45)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="h-2 bg-[repeating-linear-gradient(90deg,var(--gold)_0,var(--gold)_3px,transparent_3px,transparent_9px)] opacity-30"
      />
      <form
        id={id}
        onSubmit={handleSubmit}
        noValidate
        className="px-5 py-6 md:px-8 md:py-8"
      >
        <div className="flex flex-col gap-3 border-b border-dashed border-line pb-6 sm:gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-gold">
              Quote brief
            </p>
            <p className="mt-1 font-serif text-2xl tracking-tight text-ink">
              Enquiry docket
            </p>
          </div>
          <p className="font-sans text-xs leading-relaxed text-ink-muted">
            <span className="font-semibold tabular-nums text-gold">
              {filledCount}/{requiredKeys.length}
            </span>{" "}
            required lines inked
            <span className="mt-1 block sm:mt-0 sm:inline">
              <span className="hidden sm:inline"> · </span>
              To{" "}
              <span className="break-all text-ink sm:break-normal">
                {quoteInboxEmailDisplay}
              </span>
            </span>
          </p>
        </div>

        <p className="mt-5 font-sans text-sm leading-relaxed text-ink-muted">
          {sent
            ? null
            : "Complete the lines below, then send — your quote brief goes straight to our inboxes. No mail app needed."}
        </p>

        {sent ? (
          <div
            className="mt-6 rounded-sm border border-gold/40 bg-canvas-muted px-4 py-4"
            role="status"
          >
            <p className="font-sans text-sm leading-relaxed text-ink">
              Thank you — your quote brief was sent to {quoteInboxEmailDisplay}.
              We will reply to the email you provided. If nothing arrives in a
              few minutes, check spam or quarantine (some GoDaddy filters hold
              automated mail).
            </p>
            <button
              type="button"
              className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark underline-offset-4 hover:underline"
              onClick={() => {
                setSent(false);
                setError(null);
                setFields(emptyFields);
                setCategorySlug("");
                setLotId("");
                setProductSpecific("");
                setBotcheck("");
              }}
            >
              Send another brief
            </button>
          </div>
        ) : null}

        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          className="sr-only"
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
          aria-hidden
        />

        <fieldset className="mt-8 space-y-5" disabled={sent}>
          <legend className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            01 · Who you are
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" htmlFor={`${id}-name`} required>
              <input
                id={`${id}-name`}
                name="fullName"
                autoComplete="name"
                required
                className={fieldLine}
                value={fields.fullName}
                onChange={(e) => update("fullName", e.target.value)}
              />
            </Field>
            <Field label="Company" htmlFor={`${id}-company`}>
              <input
                id={`${id}-company`}
                name="company"
                autoComplete="organization"
                className={fieldLine}
                value={fields.company}
                onChange={(e) => update("company", e.target.value)}
              />
            </Field>
            <Field label="Work email" htmlFor={`${id}-email`} required>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                className={fieldLine}
                value={fields.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </Field>
            <Field label="Phone" htmlFor={`${id}-phone`} required>
              <input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                className={fieldLine}
                value={fields.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset
          className="mt-10 space-y-5 border-t border-line/80 pt-8"
          disabled={sent}
        >
          <legend className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            02 · The lot
          </legend>
          <Field label="Catalogue chapter" htmlFor={`${id}-category`} required>
            <select
              id={`${id}-category`}
              name="category"
              required
              className={selectLine}
              value={categorySlug}
              onChange={(e) => chooseCategory(e.target.value)}
            >
              <option value="">Choose a chapter…</option>
              {productCategories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>
          {categorySlug ? (
            <Field label="Product" htmlFor={`${id}-lot`} required>
              <select
                id={`${id}-lot`}
                name="lot"
                required
                className={selectLine}
                value={lotId}
                onChange={(e) => setLotId(e.target.value)}
              >
                {lots.map((lot) => (
                  <option key={lot.id} value={lot.id}>
                    {lot.name}
                  </option>
                ))}
              </select>
            </Field>
          ) : null}
          {categorySlug &&
          lotId &&
          lotNeedsSpecificName(categorySlug, lotId) ? (
            <Field
              label="Specific product"
              htmlFor={`${id}-product-specific`}
              required
            >
              <input
                id={`${id}-product-specific`}
                name="productSpecific"
                required
                placeholder="Name the spice, seed, or line"
                className={fieldLine}
                value={productSpecific}
                onChange={(e) => setProductSpecific(e.target.value)}
              />
            </Field>
          ) : null}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Form needed" htmlFor={`${id}-form`}>
              <input
                id={`${id}-form`}
                name="form"
                placeholder="Whole, ground, blend…"
                className={fieldLine}
                value={fields.form}
                onChange={(e) => update("form", e.target.value)}
              />
            </Field>
            <Field label="Required Quantity" htmlFor={`${id}-volume`} required>
              <input
                id={`${id}-volume`}
                name="volume"
                required
                placeholder="MT, FCL, bags…"
                className={fieldLine}
                value={fields.volume}
                onChange={(e) => update("volume", e.target.value)}
              />
            </Field>
          </div>
          <Field label="Destination country" htmlFor={`${id}-destination`} required>
            <input
              id={`${id}-destination`}
              name="destination"
              required
              placeholder="Country, port, or city"
              className={fieldLine}
              value={fields.destination}
              onChange={(e) => update("destination", e.target.value)}
            />
          </Field>
          <Field label="Notes" htmlFor={`${id}-notes`}>
            <textarea
              id={`${id}-notes`}
              name="notes"
              rows={4}
              className={cn(fieldLine, "resize-y")}
              placeholder="Certs, timing, incoterms…"
              value={fields.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </Field>
        </fieldset>

        {error ? (
          <p className="mt-6 font-sans text-sm text-gold-dark" role="alert">
            {error}
          </p>
        ) : null}

        {!sent ? (
          <div className="mt-10 flex flex-col gap-3 border-t border-dashed border-gold/40 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-sm italic text-ink-muted">
              One click — we email our team; you stay on this page.
            </p>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center rounded-sm bg-gold px-8 py-3.5 font-sans text-sm font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {sending ? "Sending…" : "Send message"}
            </button>
          </div>
        ) : null}
      </form>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
        {label}
        {required ? (
          <span className="text-gold" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}