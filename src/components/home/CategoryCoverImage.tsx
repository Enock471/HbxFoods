"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { productImageLayout } from "@/data/product-images";

type CategoryCoverImageProps = {
  slug: string;
  fallbackSrc: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function CategoryCoverImage({
  slug,
  fallbackSrc,
  alt,
  sizes,
  className,
  priority,
}: CategoryCoverImageProps) {
  const chain = useMemo(
    () => [...productImageLayout.categoryCoverSources(slug), fallbackSrc],
    [slug, fallbackSrc],
  );
  const [index, setIndex] = useState(0);
  const src = chain[index] ?? fallbackSrc;

  useEffect(() => {
    setIndex(0);
  }, [slug]);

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