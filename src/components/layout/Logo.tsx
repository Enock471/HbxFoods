import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  return (
    <Link
      href={routes.home}
      className="group inline-flex items-center gap-3"
      aria-label="HBX Foods — Home"
    >
      <Image
        src="/brand/hbx-emblem.png"
        alt=""
        width={320}
        height={320}
        priority
        className="h-14 w-auto shrink-0"
      />
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-serif text-lg font-medium uppercase tracking-[0.22em] transition-colors duration-300 md:text-xl",
            inverted
              ? "text-canvas group-hover:text-gold-light"
              : "text-ink group-hover:text-gold",
          )}
        >
          HBX FOODS
        </span>
        <span
          className={cn(
            "mt-1 hidden font-sans text-[0.55rem] font-medium uppercase tracking-[0.32em] transition-colors duration-300 md:block",
            inverted ? "text-gold-light" : "text-gold",
          )}
        >
          Pure · Authentic · Aromatic
        </span>
      </span>
    </Link>
  );
}
