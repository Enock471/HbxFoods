"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type StapleCoverImageProps = {
  coverSrc: string;
  fallbackSrc: string;
  alt: string;
  sizes: string;
  className?: string;
};

export function StapleCoverImage({
  coverSrc,
  fallbackSrc,
  alt,
  sizes,
  className,
}: StapleCoverImageProps) {
  const [src, setSrc] = useState(coverSrc);

  useEffect(() => {
    setSrc(coverSrc);
  }, [coverSrc]);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => {
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
    />
  );
}