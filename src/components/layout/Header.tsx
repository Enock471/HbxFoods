"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { ProductsMegaMenu } from "@/components/layout/ProductsMegaMenu";
import { productCategories } from "@/data/product-categories";
import { pathHasHeroOverlay, routes } from "@/lib/routes";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const overHero = pathHasHeroOverlay(pathname);
  const productsTriggerId = useId();
  const productsPanelId = useId();
  const navItemRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!overHero);

  const frosted = !overHero || scrolled;

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openProducts = useCallback(() => {
    clearCloseTimer();
    setProductsOpen(true);
  }, []);

  const scheduleCloseProducts = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setProductsOpen(false), 160);
  }, []);

  const closeProducts = useCallback(() => {
    clearCloseTimer();
    setProductsOpen(false);
  }, []);

  useEffect(() => {
    closeProducts();
    setMobileOpen(false);
  }, [pathname, closeProducts]);

  useEffect(() => {
    if (!overHero) {
      setScrolled(true);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 40);
    setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero, pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProducts();
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeProducts]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!navItemRef.current?.contains(event.target as Node)) {
        closeProducts();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [closeProducts]);

  const focusFirstCategory = () => {
    window.setTimeout(() => {
      const first = document.querySelector<HTMLAnchorElement>(
        `[data-category-slug="${productCategories[0]?.slug}"]`,
      );
      first?.focus();
    }, 20);
  };

  const navLinkClass = cn(
    "font-sans text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold",
    frosted ? "text-ink-soft" : "text-canvas",
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-[background-color,border-color,backdrop-filter] duration-300",
          frosted
            ? "border-b border-gold/40 bg-canvas/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="relative mx-auto h-full max-w-6xl">
          <div className="flex h-full items-center justify-between px-5 md:px-8">
            <Logo inverted={!frosted} />

            <nav aria-label="Primary" className="hidden items-center md:flex">
              <ul className="flex items-center gap-10">
                <li>
                  <Link href={routes.about} className={navLinkClass}>
                    About
                  </Link>
                </li>
                <li>
                  <Link href={routes.home} className={navLinkClass}>
                    Home
                  </Link>
                </li>
                <li
                  ref={navItemRef}
                  className="relative"
                  onMouseEnter={openProducts}
                  onMouseLeave={scheduleCloseProducts}
                  onFocusCapture={openProducts}
                  onBlurCapture={(event) => {
                    if (!navItemRef.current?.contains(event.relatedTarget as Node)) {
                      scheduleCloseProducts();
                    }
                  }}
                >
                  <Link
                    id={productsTriggerId}
                    href={routes.products}
                    aria-haspopup="true"
                    aria-expanded={productsOpen}
                    aria-controls={productsPanelId}
                    className={cn(
                      navLinkClass,
                      "inline-flex items-center gap-1.5",
                      productsOpen && "text-gold",
                    )}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                        event.preventDefault();
                        openProducts();
                        focusFirstCategory();
                      }
                    }}
                  >
                    Products
                    <span
                      className={cn(
                        "text-[0.6rem] transition-transform duration-200",
                        productsOpen ? "rotate-180 text-gold" : frosted ? "text-ink-muted" : "text-canvas/80",
                      )}
                      aria-hidden
                    >
                      ▾
                    </span>
                  </Link>
                  <AnimatePresence>
                    {productsOpen ? (
                      <div
                        className="absolute right-0 top-full z-50 hidden pt-2 md:block"
                        onMouseEnter={openProducts}
                        onMouseLeave={scheduleCloseProducts}
                      >
                        <ProductsMegaMenu
                          id={productsPanelId}
                          labelledBy={productsTriggerId}
                          onClose={closeProducts}
                        />
                      </div>
                    ) : null}
                  </AnimatePresence>
                </li>
                <li>
                  <Link href={routes.contact} className={navLinkClass}>
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors duration-300 md:hidden",
                frosted
                  ? "border-line text-ink"
                  : "border-canvas/50 text-canvas",
              )}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="sr-only">Open menu</span>
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span
                  className={cn(
                    "block h-px w-5 transition-colors duration-300",
                    frosted ? "bg-ink" : "bg-canvas",
                  )}
                />
                <span
                  className={cn(
                    "block h-px w-5 transition-colors duration-300",
                    frosted ? "bg-ink" : "bg-canvas",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <div id="mobile-navigation">
          <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
        </div>
      </header>
      {overHero ? null : (
        <div className="h-[var(--header-height)] shrink-0" aria-hidden />
      )}
    </>
  );
}
