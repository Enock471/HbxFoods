"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ProductCategoryItem } from "@/components/layout/ProductCategoryItem";
import { productCategories } from "@/data/product-categories";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [productsOpen, setProductsOpen] = useState(false);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (productsOpen) {
          setProductsOpen(false);
        } else {
          onClose();
        }
      }
    },
    [onClose, productsOpen],
  );

  useEffect(() => {
    if (!open) {
      setProductsOpen(false);
      return;
    }
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.nav
            id={panelId}
            aria-label="Mobile"
            className="fixed inset-y-0 right-0 z-50 flex w-[min(100%,20rem)] flex-col border-l border-line bg-canvas shadow-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Menu
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="rounded-sm px-2 py-1 font-sans text-sm text-ink hover:text-gold"
              >
                Close
              </button>
            </div>
            <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
              <li>
                <Link
                  href={routes.about}
                  onClick={onClose}
                  className="block rounded-sm px-3 py-3 font-sans text-base text-ink hover:bg-canvas-muted"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href={routes.home}
                  onClick={onClose}
                  className="block rounded-sm px-3 py-3 font-sans text-base text-ink hover:bg-canvas-muted"
                >
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center justify-between">
                  <Link
                    href={routes.products}
                    onClick={onClose}
                    className="flex-1 rounded-sm px-3 py-3 font-sans text-base text-ink hover:bg-canvas-muted"
                  >
                    Products
                  </Link>
                  <button
                    type="button"
                    aria-expanded={productsOpen}
                    aria-controls="mobile-products-list"
                    onClick={() => setProductsOpen((prev) => !prev)}
                    className={cn(
                      "rounded-sm px-3 py-3 text-ink hover:text-gold",
                      productsOpen && "text-gold",
                    )}
                  >
                    <span className="sr-only">
                      {productsOpen ? "Collapse product list" : "Expand product list"}
                    </span>
                    <span
                      className={cn(
                        "inline-block text-ink-muted transition-transform",
                        productsOpen && "rotate-180",
                      )}
                      aria-hidden
                    >
                      ▾
                    </span>
                  </button>
                </div>
                <AnimatePresence initial={false}>
                  {productsOpen ? (
                    <motion.ul
                      id="mobile-products-list"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      {productCategories.map((category) => (
                        <ProductCategoryItem
                          key={category.slug}
                          category={category}
                          mode="tap"
                        />
                      ))}
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </li>
              <li>
                <Link
                  href={routes.contact}
                  onClick={onClose}
                  className="block rounded-sm px-3 py-3 font-sans text-base text-ink hover:bg-canvas-muted"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.nav>
        </>
      ) : null}
    </AnimatePresence>
  );
}
