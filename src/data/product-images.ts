import type { ProductCategory } from "@/data/product-categories";

const ext = [".png", ".jpg", ".jpeg", ".webp"] as const;

function withExtensions(basePath: string): string[] {
  return ext.map((suffix) => `${basePath}${suffix}`);
}

/**
 * Where to put downloaded product photos under `public/`.
 * Folder names must match category `slug` values exactly.
 */
export const productImageLayout = {
  /** Chapter hero (top of `/products/[category]`). Files: `cover.png` or `cover.jpg` */
  categoryCoverSources: (slug: string) =>
    withExtensions(`/products/categories/${slug}/cover`),
  categoryCover: (slug: string) =>
    `/products/categories/${slug}/cover.png`,
  /** Still life beside the register + optional `banner.jpg`. */
  categoryBannerSources: (slug: string) =>
    withExtensions(`/products/categories/${slug}/banner`),
  categoryBanner: (slug: string) =>
    `/products/categories/${slug}/banner.jpg`,
  /**
   * One photo per register line — match lot `id` in category-lots.ts.
   * Example: `public/products/categories/seeds/lots/cumin.png`
   */
  categoryLotSources: (slug: string, lotId: string) =>
    withExtensions(`/products/categories/${slug}/lots/${lotId}`),
  categoryLot: (slug: string, lotId: string) =>
    `/products/categories/${slug}/lots/${lotId}.png`,
  shared: (filename: string) => `/products/shared/${filename}`,
} as const;

export function defaultCategoryImage(category: ProductCategory): string {
  return productImageLayout.categoryCover(category.slug);
}