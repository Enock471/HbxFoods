import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { ContactDeskStill } from "@/components/contact/ContactDeskStill";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { QuoteBriefForm } from "@/components/contact/QuoteBriefForm";
import { SocialIcons } from "@/components/layout/SocialIcons";
import { contactInfo } from "@/data/contact";
import { buildMailtoHref, buildWhatsAppEnquiryHref } from "@/lib/enquiry";
import { routes } from "@/lib/routes";

/** Promises shown to buyers — confirm turnaround times with the owner before changing. */
const afterYouSend = [
  {
    id: "01",
    title: "We confirm receipt",
    body: "A member of the desk acknowledges your brief within one business day, from info@ or supply@.",
  },
  {
    id: "02",
    title: "Specs and samples",
    body: "We send the grade specification for your lot and arrange samples when you need them for approval.",
  },
  {
    id: "03",
    title: "A written quote",
    body: "Price, packing, lead time, and the export documents for your destination — in writing, ready to forward.",
  },
] as const;

const emailLines = [
  {
    address: contactInfo.emails[0],
    role: "General line",
    note: "First enquiries and introductions.",
  },
  {
    address: contactInfo.emails[1],
    role: "Supply line",
    note: "Availability, lots, lead times, and export documents.",
  },
] as const;

type ContactDeskProps = {
  categorySlug?: string;
  categoryLabel?: string;
};

export function ContactDesk({ categorySlug, categoryLabel }: ContactDeskProps) {
  return (
    <main className="flex-1 bg-canvas">
      <h1 className="sr-only">Contact HBX Foods — send a quote brief</h1>

      <header className="border-b border-dashed border-gold/40 bg-canvas-muted/70">
        <div
          aria-hidden
          className="h-1.5 w-full bg-[repeating-linear-gradient(90deg,var(--gold)_0,var(--gold)_4px,transparent_4px,transparent_10px)] opacity-25"
        />
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 md:flex-row md:items-end md:justify-between md:gap-8 md:px-8 md:py-7">
          <div className="flex items-end gap-4">
            <span
              className="hidden font-serif text-5xl leading-none text-gold/30 [font-variant-numeric:lining-nums] sm:inline"
              aria-hidden
            >
              08
            </span>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                Chapter eight
              </p>
              <p
                className="mt-2 max-w-xl font-serif text-2xl leading-snug tracking-tight text-ink md:text-3xl"
                role="doc-subtitle"
              >
                Name the lot. We answer in writing.
              </p>
            </div>
          </div>
          <p className="max-w-sm border-l border-line pl-4 font-sans text-sm leading-relaxed text-ink-muted md:pb-1">
            For wholesalers and export buyers — not a retail shop. Send the
            brief below, or reach the desk directly by email or WhatsApp.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {categoryLabel ? (
          <CategoryBanner
            categorySlug={categorySlug}
            categoryLabel={categoryLabel}
          />
        ) : null}

        <div className="grid min-w-0 gap-10 py-8 sm:py-10 md:py-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
          <section
            id="quote-brief"
            aria-labelledby="quote-brief-heading"
            className="scroll-mt-24"
          >
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              Open an enquiry
            </p>
            <h2
              id="quote-brief-heading"
              className="mt-2 font-serif text-3xl tracking-tight text-ink md:text-4xl"
            >
              Attach your numbers in writing
            </h2>
            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-ink-muted">
              Product, quantity, and destination are enough to start. The brief
              goes straight to both desks.
            </p>
            <QuoteBriefForm
              key={categorySlug ?? "all"}
              id="quote-brief-form"
              className="mt-8"
              initialCategorySlug={categorySlug}
            />
          </section>

          <DirectLines categoryLabel={categoryLabel} />
        </div>
      </div>

      <AfterYouSendBand />
    </main>
  );
}

function CategoryBanner({
  categorySlug,
  categoryLabel,
}: {
  categorySlug?: string;
  categoryLabel: string;
}) {
  return (
    <div className="mt-8 flex flex-col gap-3 border border-line bg-canvas-muted px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="font-sans text-sm text-ink">
        <span className="font-semibold uppercase tracking-[0.14em] text-gold">
          Open line
        </span>
        <span className="mt-1 block font-serif text-xl text-ink sm:mt-0 sm:inline sm:pl-3">
          {categoryLabel}
        </span>
      </p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-sm">
        <Link
          href={routes.contact}
          className="text-ink-muted underline-offset-2 hover:text-gold hover:underline"
        >
          Clear chapter
        </Link>
        <Link
          href={
            categorySlug
              ? routes.productCategory(categorySlug)
              : routes.products
          }
          className="text-ink-muted underline-offset-2 hover:text-gold hover:underline"
        >
          {categorySlug ? "Back to folio" : "Lot book"}
        </Link>
      </div>
    </div>
  );
}

function DirectLines({ categoryLabel }: { categoryLabel?: string }) {
  const mailtoOptions = categoryLabel ? { categoryLabel } : undefined;

  return (
    <aside aria-labelledby="direct-lines-heading" className="lg:pt-2">
      <div className="border border-line bg-canvas-muted/60 p-5 md:p-6 lg:sticky lg:top-28">
        <div className="flex items-start gap-5">
          <ContactDeskStill className="hidden w-28 shrink-0 sm:block" />
          <div className="min-w-0">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              Direct lines
            </p>
            <h2
              id="direct-lines-heading"
              className="mt-2 font-serif text-2xl tracking-tight text-ink"
            >
              Prefer to write yourself?
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
              Email for anything you want on file. WhatsApp for a quick read
              on grades or availability.
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {emailLines.map((line) => (
            <li
              key={line.address}
              className="border border-line bg-canvas px-4 py-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                  {line.role}
                </p>
                <CopyEmailButton email={line.address} />
              </div>
              <a
                href={buildMailtoHref(line.address, mailtoOptions)}
                className="mt-1 block break-all font-sans text-base font-medium text-ink transition-colors hover:text-gold"
              >
                {line.address}
              </a>
              <p className="mt-1 font-sans text-sm text-ink-muted">
                {line.note}
              </p>
            </li>
          ))}
        </ul>

        <a
          href={buildWhatsAppEnquiryHref({ categoryLabel })}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-center rounded-sm bg-gold px-6 py-3.5 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Message on WhatsApp
        </a>
        <p className="mt-2 text-center font-sans text-sm text-ink-muted">
          {contactInfo.whatsapp.display}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Follow the desk
          </p>
          <SocialIcons />
        </div>
      </div>
    </aside>
  );
}

function AfterYouSendBand() {
  return (
    <section
      aria-labelledby="after-send-heading"
      className="border-t border-gold/30 bg-forest-rich py-14 text-canvas md:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            What happens next
          </p>
          <h2
            id="after-send-heading"
            className="mt-3 max-w-2xl font-serif text-3xl tracking-tight md:text-4xl"
          >
            After you send the brief
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {afterYouSend.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={Math.min(index * 0.08, 0.2)}>
                <div className="border-t border-gold-light/40 pt-5">
                  <p className="font-serif text-4xl leading-none text-gold-light [font-variant-numeric:lining-nums]">
                    {step.id}
                  </p>
                  <h3 className="mt-4 font-serif text-xl tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-canvas/80">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 font-sans text-sm text-canvas/70">
          Distributors, manufacturers, and export buyers · Based in{" "}
          {contactInfo.address} · Supply worldwide
        </p>
      </div>
    </section>
  );
}
