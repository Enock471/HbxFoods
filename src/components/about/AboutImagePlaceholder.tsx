import { cn } from "@/lib/cn";

type AboutImagePlaceholderProps = {
  suggestedPath: string;
  label: string;
  className?: string;
};

export function AboutImagePlaceholder({
  suggestedPath,
  label,
  className,
}: AboutImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[12rem] flex-col items-center justify-center gap-2 border border-dashed border-gold/45 bg-canvas-muted px-4 py-8 text-center md:min-h-[16rem]",
        className,
      )}
    >
      <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold">
        Placeholder
      </p>
      <p className="font-serif text-lg text-ink">{label}</p>
      <p className="max-w-[14rem] font-sans text-xs leading-relaxed text-ink-muted">
        Optional: <span className="text-ink-soft">public/{suggestedPath}</span>
      </p>
    </div>
  );
}