import { SocialIcons } from "@/components/layout/SocialIcons";
import { contactInfo, visibleSocialLinks } from "@/data/contact";
import { cn } from "@/lib/cn";

type ContactDetailsProps = {
  tone?: "onLight" | "onDark";
  className?: string;
};

export function ContactDetails({
  tone = "onLight",
  className,
}: ContactDetailsProps) {
  const text = tone === "onDark" ? "text-canvas/90 hover:text-gold" : "text-ink-muted hover:text-gold";

  return (
    <div className={className}>
      <ul className="space-y-2 font-sans text-sm">
        {contactInfo.emails.map((email) => (
          <li key={email}>
            <a href={`mailto:${email}`} className={cn("transition-colors", text)}>
              {email}
            </a>
          </li>
        ))}
        <li>
          <a
            href={contactInfo.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("transition-colors", text)}
          >
            {contactInfo.whatsapp.display}
          </a>
        </li>
        <li className={tone === "onDark" ? "text-canvas/90" : "text-ink-muted"}>
          {contactInfo.address}
        </li>
      </ul>
      {visibleSocialLinks.length > 0 ? (
        <SocialIcons className="mt-5" />
      ) : null}
    </div>
  );
}
