"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { ProductCategoryItem } from "@/components/layout/ProductCategoryItem";
import { productCategories } from "@/data/product-categories";
import { cn } from "@/lib/cn";

type ProductsMegaMenuProps = {
  id: string;
  labelledBy: string;
  onClose: () => void;
  className?: string;
};

const panelVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.16, ease: [0.4, 0, 1, 1] as const },
  },
};

export function ProductsMegaMenu({
  id,
  labelledBy,
  onClose,
  className,
}: ProductsMegaMenuProps) {
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const focusItem = (index: number) => {
    const count = productCategories.length;
    const next = (index + count) % count;
    itemRefs.current[next]?.focus();
  };

  const handleArrowKey = (
    event: React.KeyboardEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusItem(index + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusItem(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusItem(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusItem(productCategories.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      document.getElementById(labelledBy)?.focus();
    }
  };

  return (
    <motion.div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={cn(
        "w-[min(18.75rem,calc(100vw-2rem))] overflow-hidden rounded-sm border border-line bg-canvas py-2 shadow-menu",
        className,
      )}
    >
      <ul className="flex flex-col">
        {productCategories.map((category, index) => (
          <ProductCategoryItem
            key={category.slug}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            category={category}
            mode="hover"
            onArrowKey={(event) => handleArrowKey(event, index)}
          />
        ))}
      </ul>
    </motion.div>
  );
}
