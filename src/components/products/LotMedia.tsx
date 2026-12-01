"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { productImageLayout } from "@/data/product-images";

type LotMediaProps = {
  categorySlug: string;
  lotId: string;
  fallbackSrc: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function lotImageSources(
  categorySlug: string,
  lotId: string,
  fallbackSrc: string,
): string[] {
  return [
    ...productImageLayout.categoryLotSources(categorySlug, lotId),
    ...productImageLayout.categoryCoverSources(categorySlug),
    fallbackSrc,
  ];
}

export function LotMedia({
  categorySlug,
  lotId,
  fallbackSrc,
  alt,
  sizes,
  className,
  priority,
}: LotMediaProps) {
  const chain = useMemo(
    () => lotImageSources(categorySlug, lotId, fallbackSrc),
    [categorySlug, lotId, fallbackSrc],
  );
  const [index, setIndex] = useState(0);
  const src = chain[index] ?? fallbackSrc;

  useEffect(() => {
    setIndex(0);
  }, [categorySlug, lotId]);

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