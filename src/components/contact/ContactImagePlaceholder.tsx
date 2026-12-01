import { cn } from "@/lib/cn";

type ContactImagePlaceholderProps = {
  /** File path under `public/` — e.g. `contact/desk-still.jpg` */
  suggestedPath: string;
  label: string;
  className?: string;
};

export function ContactImagePlaceholder({
  suggestedPath,
  label,
  className,
}: ContactImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "clip-arch flex aspect-4/5 w-full max-w-[17rem] flex-col items-center justify-center gap-2 border border-dashed border-gold/45 bg-canvas-muted px-4 py-8 text-center sm:max-w-none",
        className,
      )}
    >
      <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold">
        Placeholder
      </p>
      <p className="font-serif text-lg text-ink">{label}</p>
      <p className="max-w-[12rem] font-sans text-xs leading-relaxed text-ink-muted">
        Add image at{" "}
        <span className="text-ink-soft">public/{suggestedPath}</span>
      </p>
    </div>
  );
}