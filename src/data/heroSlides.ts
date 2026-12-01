export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  href: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "hero-1",
    src: "/hero/Hero-1.jpg",
    alt: "Bright red chillies and whole spices in a generous, textured spread",
    caption: "Chilli & Whole Spices",
    href: "/products",
  },
  {
    id: "hero-2",
    src: "/hero/Hero-2.jpg",
    alt: "Finely ground spices in warm, vivid colours",
    caption: "Ground Spices",
    href: "/products",
  },
  {
    id: "hero-3",
    src: "/hero/Hero-3.jpg",
    alt: "House spice blends arranged in bowls and sacks",
    caption: "Spice Blends",
    href: "/products/spice-blends",
  },
  {
    id: "hero-4",
    src: "/hero/Hero-4.jpg",
    alt: "Aromatic seeds and whole spices ready for the mill",
    caption: "Seeds & Aromatics",
    href: "/products/seeds",
  },
  {
    id: "hero-5",
    src: "/hero/Hero-5.jpg",
    alt: "Carefully graded premium spices in a refined display",
    caption: "Premium Quality",
    href: "/products",
  },
];

/** Ken Burns zoom segment — fold starts when zoom reaches max. */
export const HERO_ZOOM_MS = 4800;
/** Paper-fold turn to the next slide (ms). */
export const HERO_FOLD_MS = 1200;
/** Full time per slide (zoom + fold). */
export const HERO_INTERVAL_MS = HERO_ZOOM_MS + HERO_FOLD_MS;
export const HERO_ZOOM = 1.08;