import { categoryLotBooks, getCategoryLotBook } from "@/data/category-lots";
import { getCategoryBySlug } from "@/data/product-categories";

export function composeQuoteProduct(
  categorySlug: string,
  lotId: string,
  specificName: string,
): string {
  const category = getCategoryBySlug(categorySlug);
  const chapter = category?.label ?? categorySlug;
  const trimmed = specificName.trim();

  if (trimmed) return `${chapter} — ${trimmed}`;

  const book = getCategoryLotBook(categorySlug);
  const lot = book.lots.find((item) => item.id === lotId);
  if (lot && lot.id !== "range") return `${chapter} — ${lot.name}`;

  return chapter;
}

export function categoryHasNamedLots(categorySlug: string): boolean {
  return Boolean(categoryLotBooks[categorySlug]);
}

export function lotNeedsSpecificName(
  categorySlug: string,
  lotId: string,
): boolean {
  if (lotId === "other" || lotId === "range") return true;
  return !categoryHasNamedLots(categorySlug);
}