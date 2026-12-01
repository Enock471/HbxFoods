import { visibleSocialLinks } from "@/data/contact";
import { cn } from "@/lib/cn";

type SocialIconsProps = {
  className?: string;
};

export function SocialIcons({ className }: SocialIconsProps) {
  if (visibleSocialLinks.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {visibleSocialLinks.map((link) => (
        <li key={link.name}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.name}: ${link.handle}`}
            className="inline-flex text-gold transition-colors hover:text-gold-light"
          >
            <SocialGlyph name={link.name} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function SocialGlyph({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "LinkedIn") {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10.5V17" />
        <circle cx="8" cy="8" r="0.6" fill="currentColor" stroke="none" />
        <path d="M11.5 17v-4.2c0-1.3.7-2.3 2.2-2.3s2.3 1 2.3 2.3V17" />
      </svg>
    );
  }

  if (name === "Instagram") {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg {...common} viewBox="0 0 24 24">
      <path d="M14 9h3.5l-.6 2.2H14V21h-3.2v-9.8H8.5V9h2.3V7.4c0-2.6 1.3-4.4 4.5-4.4H17.5v2.3h-1.5c-1.1 0-1.9.6-1.9 1.8V9Z" />
    </svg>
  );
}
