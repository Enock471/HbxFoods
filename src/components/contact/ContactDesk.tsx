import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { ContactDeskStill } from "@/components/contact/ContactDeskStill";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { SocialIcons } from "@/components/layout/SocialIcons";
import { contactInfo } from "@/data/contact";
import {
  buildMailtoHref,
  buildWhatsAppEnquiryHref,
  quoteInboxEmail,
} from "@/lib/enquiry";
import { quoteBriefHref, routes } from "@/lib/routes";

const aboutQuoteBrief = routes.quoteBrief;

const deskNotes = [
  {
    id: "01",
    title: "Written quotes land in your inbox",
    body: "Official quotes and export paperwork go through email so your team can forward, file, and approve — not lost in a chat thread.",
  },
  {
    id: "02",
    title: "WhatsApp when the clock matters",
    body: "Ping us for a quick take on grades or availability. When the lot firms up, we still put numbers and documents in writing.",
  },
  {
    id: "03",
    title: "The full form lives on About",
    body: "Use the structured quote brief on the About page for written enquiries. Here, the buttons open mail or WhatsApp with a ready-made brief.",
  },
  {
    id: "04",
    title: "Quote line",
    body: `Send specs, volumes, and destination to ${quoteInboxEmail} — our primary business inbox for new quotes and introductions.`,
  },
] as const;

const emailLines = [
  {
    id: "01",
    address: contactInfo.emails[0],
    role: "General line",
    note: "First enquiries, introductions, and routing to the right desk.",
  },
  {
    id: "02",
    address: contactInfo.emails[1],
    role: "Supply line",
    note: "Availability, lots, lead times, and export documentation.",
  },
] as const;

type ContactDeskProps = {
  categorySlug?: string;
  categoryLabel?: string;
};

type MailtoOptions = { categoryLabel: string };

export function ContactDesk({
  categorySlug,
  categoryLabel,
}: ContactDeskProps) {
  const whatsappHref = buildWhatsAppEnquiryHref({ categoryLabel });
  const mailtoOptions: MailtoOptions | undefined = categoryLabel
    ? { categoryLabel }
    : undefined;

  return (
    <main className="flex-1 bg-canvas">
      <h1 className="sr-only">Contact HBX Foods — open an enquiry</h1>

      <header className="border-b border-dashed border-gold/40 bg-canvas-muted/70">
        <div
          aria-hidden
          className="h-1.5 w-full bg-[repeating-linear-gradient(90deg,var(--gold)_0,var(--gold)_4px,transparent_4px,transparent_10px)] opacity-25"
        />
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 md:flex-row md:items-end md:justify-between md:gap-8 md:px-8 md:py-7">
          <div className="flex items-end gap-4">
            <span
              className="hidden font-serif text-5xl leading-none text-gold/30 sm:inline"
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
            For wholesalers and export buyers — not a retail shop. Scroll to email
            or WhatsApp; attach specs when you have them.
          </p>
        </div>
      </header>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-5 top-0 hidden w-px bg-gold/30 md:left-8 md:block"
        />

        <div className="md:pl-10 lg:pl-14">
          {categoryLabel ? (
            <Reveal>
              <CategoryBanner
                categorySlug={categorySlug}
                categoryLabel={categoryLabel}
              />
            </Reveal>
          ) : null}

          <div className="mt-8 grid gap-14 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:pb-16">
            <Reveal>
              <DeskNotesSection quoteHref={quoteBriefHref(categorySlug)} />
            </Reveal>

            <Reveal delay={0.08}>
              <DirectLinesSection
                whatsappHref={whatsappHref}
                mailtoOptions={mailtoOptions}
              />
            </Reveal>
          </div>
        </div>
      </div>

      <ResponseBand />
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
        {categorySlug ? (
          <Link
            href={routes.productCategory(categorySlug)}
            className="text-ink-muted underline-offset-2 hover:text-gold hover:underline"
          >
            Back to folio
          </Link>
        ) : (
          <Link
            href={routes.products}
            className="text-ink-muted underline-offset-2 hover:text-gold hover:underline"
          >
            Lot book
          </Link>
        )}
      </div>
    </div>
  );
}

function DeskNotesSection({ quoteHref }: { quoteHref: string }) {
  return (
    <section aria-labelledby="desk-notes-heading">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
        The desk
      </p>
      <h2
        id="desk-notes-heading"
        className="mt-2 font-serif text-3xl tracking-tight text-ink md:text-4xl"
      >
        How quotes reach us
      </h2>
      <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-ink-muted md:text-base">
        This page is the live line — quick email or WhatsApp. For the full
        structured quote brief, use{" "}
        <Link
          href={aboutQuoteBrief}
          className="font-medium text-gold-dark underline-offset-2 hover:text-gold hover:underline"
        >
          About
        </Link>
        .
      </p>
      <ul className="mt-8 space-y-6 border-t border-line pt-8">
        {deskNotes.map((note) => (
          <li key={note.id}>
            <p className="font-sans text-xs font-semibold tracking-[0.2em] text-gold">
              {note.id} · {note.title}
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink md:text-base">
              {note.body}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href={quoteHref}
          className="inline-flex items-center justify-center rounded-sm bg-gold px-6 py-3 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Get a quote by email
        </Link>
        <Link
          href={routes.products}
          className="inline-flex items-center justify-center rounded-sm border border-line px-6 py-3 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:border-gold hover:text-gold-dark"
        >
          Browse the lot book
        </Link>
      </div>
    </section>
  );
}

function DirectLinesSection({
  whatsappHref,
  mailtoOptions,
}: {
  whatsappHref: string;
  mailtoOptions?: MailtoOptions;
}) {
  return (
    <section aria-labelledby="direct-lines-heading">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
        <ContactDeskStill className="mx-auto shrink-0 lg:mx-0 lg:w-[42%]" />
        <div className="min-w-0 flex-1">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Direct lines
          </p>
          <h2
            id="direct-lines-heading"
            className="mt-2 font-serif text-3xl tracking-tight text-ink"
          >
            Write or message the desk
          </h2>

          <ul className="mt-8 space-y-4">
            {emailLines.map((line) => (
              <li
                key={line.address}
                className="border border-line bg-canvas px-4 py-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-gold">
                    {line.id}
                  </span>
                  <CopyEmailButton email={line.address} />
                </div>
                <a
                  href={buildMailtoHref(line.address, mailtoOptions)}
                  className="mt-2 block font-sans text-base font-medium text-ink transition-colors hover:text-gold"
                >
                  {line.address}
                </a>
                <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                  {line.role}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                  {line.note}
                </p>
              </li>
            ))}
          </ul>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full items-center justify-center rounded-sm bg-gold px-6 py-3.5 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Message on WhatsApp
          </a>
          <p className="mt-3 text-center font-sans text-sm text-ink-muted">
            {contactInfo.whatsapp.display}
          </p>

          <div className="mt-8 border-t border-line pt-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Social
            </p>
            <SocialIcons className="mt-3" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ResponseBand() {
  return (
    <section className="border-t border-gold/30 bg-forest-rich py-14 text-canvas md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Response
          </p>
          <p className="mt-3 max-w-2xl font-serif text-xl italic leading-relaxed text-canvas/95 md:text-2xl">
            We work with distributors, manufacturers, and export buyers. Share
            product and destination — we reply with availability, lead time, and
            the paperwork your lane needs.
          </p>
          <p className="mt-4 font-sans text-sm text-canvas/80">
            Based in {contactInfo.address} · supply worldwide
          </p>
        </Reveal>
      </div>
    </section>
  );
}