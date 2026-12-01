import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryFolio } from "@/components/products/CategoryFolio";
import {
  getCategoryBySlug,
  productCategories,
  productCategorySlugs,
} from "@/data/product-categories";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return productCategorySlugs.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const item = getCategoryBySlug(category);
  if (!item) return { title: "Products" };
  return {
    title: `${item.label} · Chapter`,
    description: item.shortDescription,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const item = getCategoryBySlug(category);
  if (!item) notFound();

  const chapterIndex = productCategories.findIndex((c) => c.slug === category);
  const chapterNumeral = String(chapterIndex + 1).padStart(2, "0");

  return <CategoryFolio category={item} chapterNumeral={chapterNumeral} />;
}