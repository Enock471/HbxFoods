import { Reveal } from "@/components/home/Reveal";
import { spiceStewardship } from "@/data/about";

export function StewardshipSection() {
  return (
    <section
      aria-labelledby="stewardship-heading"
      className="relative overflow-hidden border-b border-line py-16 md:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-canvas-muted" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_12%_8%,rgb(168_122_53_/_0.16),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_88%_92%,rgb(21_71_38_/_0.14),transparent_55%)]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-14deg, transparent, transparent 32px, rgb(35 59 36) 32px, rgb(35 59 36) 33px)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(14deg, transparent, transparent 48px, rgb(168 122 53) 48px, rgb(168 122 53) 49px)",
          }}
        />
        <span className="absolute -right-16 top-8 font-serif text-[10rem] leading-none text-forest-rich/[0.06] md:text-[14rem]">
          §
        </span>
      </div>

      <div className="relative z-10">
        <Reveal>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Stewardship
          </p>
          <h2
            id="stewardship-heading"
            className="mt-2 max-w-2xl font-serif text-3xl tracking-tight text-ink md:text-4xl"
          >
            Spices handled like they still have a nose
          </h2>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ink-muted">
            Anyone can grind hot colour. HBX treats volatile oils, moisture, and
            cleanliness as numbers you can audit — because a dull cumin lot costs
            more than a cheap quote.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-5">
          {spiceStewardship.map((item, index) => (
            <li key={item.id}>
              <Reveal delay={Math.min(index * 0.08, 0.2)}>
                <article className="h-full border border-line/90 bg-canvas/88 p-5 shadow-[0_12px_40px_-20px_rgb(35_59_36_/_0.25)] backdrop-blur-[2px] md:p-6">
                  <span
                    className="mb-4 block h-px w-12 bg-gold"
                    aria-hidden
                  />
                  <h3 className="font-serif text-xl tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted">
                    {item.copy}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}