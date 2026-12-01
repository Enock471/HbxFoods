"use client";

import { useSearchParams } from "next/navigation";
import { ContactDesk } from "@/components/contact/ContactDesk";
import { getCategoryBySlug } from "@/data/product-categories";

export function ContactDeskLoader() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category") ?? undefined;
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  return (
    <ContactDesk
      categorySlug={category?.slug}
      categoryLabel={category?.label}
    />
  );
}