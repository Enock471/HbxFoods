import { Reveal } from "@/components/home/Reveal";

const trustItems = [
  {
    label: "Lot traceability",
    copy: "Each batch tied to source and grade checks before dispatch.",
  },
  {
    label: "COA on request",
    copy: "Certificate of analysis available for qualified enquiries.",
  },
  {
    label: "Export packing",
    copy: "Bulk bags and cartons prepared for sea and air shipment.",
  },
  {
    label: "Documentation",
    copy: "Commercial invoice, packing list, and phytosanitary support.",
  },
] as const;

export function ExportTrust() {
  return (
    <section
      aria-labelledby="export-trust-heading"
      className="border-y border-line bg-canvas py-14 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p
            id="export-trust-heading"
            className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold"
          >
            Export ready
          </p>
          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-ink-muted md:text-lg">
            HBX supplies spices and grains for distributors, manufacturers, and
            export buyers. Share your forms, volumes, and destination — we reply
            with availability and export paperwork.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, index) => (
            <li key={item.label}>
              <Reveal delay={Math.min(index * 0.06, 0.18)}>
                <span className="mb-3 block h-px w-10 bg-gold" aria-hidden />
                <h3 className="font-serif text-xl tracking-tight text-ink">
                  {item.label}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                  {item.copy}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}