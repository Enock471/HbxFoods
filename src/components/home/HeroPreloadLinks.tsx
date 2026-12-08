import { heroSlides } from "@/data/heroSlides";

/** Warm the hero carousel in the document head for faster first paint. */
export function HeroPreloadLinks() {
  return (
    <>
      {heroSlides.slice(0, 3).map((slide, i) => (
        <link
          key={slide.id}
          rel="preload"
          as="image"
          href={slide.src}
          fetchPriority={i === 0 ? "high" : "auto"}
        />
      ))}
    </>
  );
}