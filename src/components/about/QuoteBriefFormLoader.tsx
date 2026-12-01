"use client";

import { useSearchParams } from "next/navigation";
import { QuoteBriefForm } from "@/components/about/QuoteBriefForm";

type QuoteBriefFormLoaderProps = {
  className?: string;
};

export function QuoteBriefFormLoader({ className }: QuoteBriefFormLoaderProps) {
  const searchParams = useSearchParams();
  const initialCategorySlug = searchParams.get("category") ?? undefined;

  return (
    <QuoteBriefForm
      className={className}
      initialCategorySlug={initialCategorySlug}
    />
  );
}