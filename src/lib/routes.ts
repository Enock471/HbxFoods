export const routes = {
  home: "/",
  products: "/products",
  productCategory: (slug: string) => `/products/${slug}`,
  about: "/about",
  aboutPartnerLane: "/about#partner-lane",
  quoteBrief: "/contact#quote-brief",
  contact: "/contact",
} as const;

export function quoteBriefHref(categorySlug?: string): string {
  if (!categorySlug) return routes.quoteBrief;
  return `${routes.contact}?category=${encodeURIComponent(categorySlug)}#quote-brief`;
}

/** Full-bleed heroes: transparent header at top, frosted after scroll. */
export function pathHasHeroOverlay(pathname: string): boolean {
  if (pathname === routes.home) return true;
  const chapterPrefix = `${routes.products}/`;
  return pathname.startsWith(chapterPrefix) && pathname !== routes.products;
}