import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { AboutSectionImage } from "@/components/about/AboutSectionImage";
import { FarmLineJourney } from "@/components/about/FarmLineJourney";
import { ExportLaneMap } from "@/components/about/ExportLaneMap";
import { StewardshipSection } from "@/components/about/StewardshipSection";
import { aboutImageSources } from "@/data/about-images";
import {
  aboutPrologue,
  farmToBuyerStations,
  krSupplyChain,
} from "@/data/about";
import {
  krAboutExtension,
  krPartnershipFull,
} from "@/data/kr-partner";
import { routes } from "@/lib/routes";

export function AboutPrologue() {
  return (
    <main className="flex-1 bg-canvas">
      <h1 className="sr-only">About HBX Foods</h1>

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
              {aboutPrologue.chapter}
            </span>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                {aboutPrologue.kicker}
              </p>
              <p
                className="mt-2 max-w-2xl font-serif text-2xl leading-snug tracking-tight text-ink md:text-3xl"
                role="doc-subtitle"
              >
                {aboutPrologue.headline}
              </p>
            </div>
          </div>
          <p className="max-w-sm border-l border-line pl-4 font-sans text-sm leading-relaxed text-ink-muted md:pb-1">
            {aboutPrologue.aside}
          </p>
        </div>
      </header>

      <div className="relative mx-auto min-w-0 max-w-6xl px-5 md:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-5 top-0 hidden w-px bg-gold/30 md:left-8 md:block"
        />

        <div className="md:pl-10 lg:pl-14">
          <section
            aria-labelledby="farm-line-heading"
            className="border-b border-line py-16 md:py-20"
          >
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,0.9fr)] lg:items-start">
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                    The line
                  </p>
                  <h2
                    id="farm-line-heading"
                    className="mt-2 font-serif text-3xl tracking-tight text-ink md:text-4xl"
                  >
                    From farm to your doorstep, visible at every station
                  </h2>
                  <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ink-muted">
                    HBX does not dump bulk into anonymous wholesale pools. We
                    keep the grower in the file, the grade on the bag, and the
                    export docs beside the pallet so your food-safety team can
                    answer questions without calling three middlemen.
                  </p>
                  <Link
                    href={routes.home}
                    className="mt-6 inline-flex font-sans text-sm font-medium text-gold-dark underline-offset-2 hover:text-gold hover:underline"
                  >
                    See harvest to hold on the home page
                  </Link>
                </div>
                <AboutSectionImage
                  sources={aboutImageSources.farmLine}
                  alt="Green crop rows at source in India"
                  sizes="(max-width: 1024px) 100vw, 28rem"
                  suggestedPath="about/farm-line.webp"
                  placeholderLabel="Origin & field still"
                  className="aspect-square w-full max-w-md lg:ml-auto lg:max-w-none"
                  imageClassName="object-cover"
                />
              </div>
            </Reveal>

            <FarmLineJourney stations={farmToBuyerStations} />
          </section>

          <StewardshipSection />

          <section
            id="partner-lane"
            aria-labelledby="partner-heading"
            className="scroll-mt-24 border-b border-line py-16 md:py-20"
          >
            <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,0.85fr)] lg:items-stretch">
              <Reveal>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                  {krPartnershipFull.eyebrow}
                </p>
                <h2
                  id="partner-heading"
                  className="mt-2 font-serif text-3xl tracking-tight text-ink md:text-4xl"
                >
                  {krPartnershipFull.headline}
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted">
                  {krAboutExtension.intro}
                </p>
                <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted">
                  {krPartnershipFull.lead}
                </p>
                <ul className="mt-8 space-y-3">
                  {krPartnershipFull.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 font-sans text-sm leading-relaxed text-ink md:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={krSupplyChain.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-sans text-sm font-semibold text-gold-dark underline-offset-4 hover:text-gold hover:underline"
                >
                  Visit {krSupplyChain.name}
                  <span aria-hidden>↗</span>
                </a>
                <p className="mt-3 font-sans text-xs text-ink-muted">
                  {krSupplyChain.location} · {krSupplyChain.tagline}
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="flex h-full flex-col border border-line bg-forest-rich p-6 text-canvas md:p-8">
                  <AboutSectionImage
                    sources={aboutImageSources.partnerLane}
                    alt="Ocean freight and warehouse logistics"
                    sizes="(max-width: 1024px) 100vw, 24rem"
                    suggestedPath="about/partner-lane.jpeg"
                    placeholderLabel="Logistics hand-off"
                    className="aspect-[16/10] w-full"
                    imageClassName="object-cover"
                  />
                  <p className="mt-6 font-serif text-lg italic leading-relaxed text-canvas/95">
                    India origin through HBX; ocean, air, or road through KR when
                    your buyer sits in the Americas, UK, or UAE.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          <section aria-labelledby="about-quote-heading" className="py-16 md:py-20">
            <Reveal>
              <div className="flex flex-col gap-6 border border-gold/35 bg-canvas-muted px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10">
                <div className="max-w-xl">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                    Quote brief
                  </p>
                  <h2
                    id="about-quote-heading"
                    className="mt-2 font-serif text-3xl tracking-tight text-ink md:text-4xl"
                  >
                    Ready to name the lot?
                  </h2>
                  <p className="mt-3 font-sans text-base leading-relaxed text-ink-muted">
                    Send product, quantity, and destination. We reply in
                    writing with grade, lead time, and export paperwork.
                  </p>
                </div>
                <Link
                  href={routes.quoteBrief}
                  className="inline-flex shrink-0 items-center justify-center rounded-sm bg-gold px-8 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Send a quote brief
                </Link>
              </div>
            </Reveal>
          </section>

          <ExportLaneMap />
        </div>
      </div>
    </main>
  );
}