"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { productImageLayout } from "@/data/product-images";

type MediaRole = "cover" | "banner";

type CategoryMediaProps = {
  slug: string;
  role: MediaRole;
  fallbackSrc: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

function sourcesForRole(slug: string, role: MediaRole): string[] {
  if (role === "banner") {
    return [...productImageLayout.categoryBannerSources(slug), ...productImageLayout.categoryCoverSources(slug)];
  }
  return productImageLayout.categoryCoverSources(slug);
}

export function CategoryMedia({
  slug,
  role,
  fallbackSrc,
  alt,
  sizes,
  className,
  priority,
}: CategoryMediaProps) {
  const chain = useMemo(
    () => [...sourcesForRole(slug, role), fallbackSrc],
    [slug, role, fallbackSrc],
  );
  const [index, setIndex] = useState(0);
  const src = chain[index] ?? fallbackSrc;

  useEffect(() => {
    setIndex(0);
  }, [slug, role]);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => {
        setIndex((current) =>
          current < chain.length - 1 ? current + 1 : current,
        );
      }}
    />
  );
}