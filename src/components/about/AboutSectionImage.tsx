"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AboutImagePlaceholder } from "@/components/about/AboutImagePlaceholder";
import { cn } from "@/lib/cn";

type AboutSectionImageProps = {
  sources: readonly string[];
  alt: string;
  sizes: string;
  suggestedPath: string;
  placeholderLabel: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function AboutSectionImage({
  sources,
  alt,
  sizes,
  suggestedPath,
  placeholderLabel,
  className,
  imageClassName = "object-cover",
  priority,
}: AboutSectionImageProps) {
  const chain = useMemo(() => [...sources], [sources]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [chain]);

  const src = index < chain.length ? chain[index] : null;

  if (!src) {
    return (
      <AboutImagePlaceholder
        suggestedPath={suggestedPath}
        label={placeholderLabel}
        className={className}
      />
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(imageClassName)}
        onError={() => setIndex((current) => current + 1)}
      />
    </div>
  );
}