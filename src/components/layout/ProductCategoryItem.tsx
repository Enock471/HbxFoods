"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { forwardRef, useState } from "react";
import type { ProductCategory } from "@/data/product-categories";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

type ProductCategoryItemProps = {
  category: ProductCategory;
  mode: "hover" | "tap";
  onArrowKey?: (event: React.KeyboardEvent<HTMLAnchorElement>) => void;
};

export const ProductCategoryItem = forwardRef<
  HTMLAnchorElement,
  ProductCategoryItemProps
>(function ProductCategoryItem(
  { category, mode, onArrowKey },
  ref,
) {
  const [revealed, setRevealed] = useState(false);
  const descriptionId = `${category.slug}-description`;

  const showDescription = revealed;

  const reveal = () => setRevealed(true);
  const hide = () => {
    if (mode === "hover") setRevealed(false);
  };

  return (
    <li
      onMouseEnter={mode === "hover" ? reveal : undefined}
      onMouseLeave={mode === "hover" ? hide : undefined}
    >
      <div
        className={cn(
          "border-l-2 px-4 py-2.5 transition-colors",
          showDescription
            ? "border-gold bg-canvas-muted/70"
            : "border-transparent",
        )}
      >
        <Link
          ref={ref}
          href={routes.productCategory(category.slug)}
          data-category-slug={category.slug}
          aria-describedby={descriptionId}
          aria-expanded={mode === "tap" ? showDescription : undefined}
          className={cn(
            "block font-serif text-[1.15rem] leading-snug tracking-wide transition-colors focus-visible:outline-none",
            showDescription ? "text-gold" : "text-ink",
          )}
          onFocus={reveal}
          onBlur={(event) => {
            const next = event.relatedTarget as Node | null;
            if (!event.currentTarget.closest("li")?.contains(next)) {
              hide();
            }
          }}
          onClick={(event) => {
            if (mode === "tap" && !revealed) {
              event.preventDefault();
              setRevealed(true);
            }
          }}
          onKeyDown={onArrowKey}
        >
          {category.label}
        </Link>
        <motion.div
          initial={false}
          animate={{
            height: showDescription ? "auto" : 0,
            opacity: showDescription ? 1 : 0,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p
            id={descriptionId}
            className="pt-1.5 font-sans text-sm leading-relaxed text-ink-muted"
          >
            {category.shortDescription}
          </p>
          {mode === "tap" ? (
            <Link
              href={routes.productCategory(category.slug)}
              className="mt-2 inline-flex font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold hover:text-gold-dark"
            >
              View
            </Link>
          ) : null}
        </motion.div>
      </div>
    </li>
  );
});
