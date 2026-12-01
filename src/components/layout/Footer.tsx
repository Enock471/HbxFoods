import Image from "next/image";
import Link from "next/link";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { productCategories } from "@/data/product-categories";
import { routes } from "@/lib/routes";

const primaryLinks = [
  { href: routes.about, label: "About" },
  { href: routes.home, label: "Home" },
  { href: routes.products, label: "Products" },
  { href: routes.contact, label: "Contact" },
] as const;

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-canvas md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Link
            href={routes.home}
            className="inline-flex items-center gap-3"
            aria-label="HBX Foods — Home"
          >
            <Image
              src="/brand/hbx-emblem.png"
              alt=""
              width={320}
              height={320}
              className="h-12 w-auto shrink-0"
            />
            <span className="font-serif text-lg font-medium uppercase tracking-[0.22em] text-canvas">
              HBX FOODS
            </span>
          </Link>
        </div>

        <nav aria-label="Footer">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-sm text-canvas/90 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Products
          </p>
          <ul className="mt-4 space-y-2">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={routes.productCategory(category.slug)}
                  className="font-sans text-sm text-canvas/90 transition-colors hover:text-gold"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Contact
          </p>
          <ContactDetails tone="onDark" className="mt-4" />
        </div>
      </div>

      <div className="border-t border-gold/30">
        <p className="mx-auto max-w-6xl px-5 py-5 pr-24 font-sans text-xs tracking-wide text-canvas/80 md:px-8">
          © {COPYRIGHT_YEAR} HBX Foods. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
