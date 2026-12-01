import type { ReactNode } from "react";

type PageShellProps = {
  title: string;
  children?: ReactNode;
};

export function PageShell({ title, children }: PageShellProps) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-16 md:px-8 md:py-24">
      <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">
        {title}
      </h1>
      {children ? (
        <div className="mt-6 font-sans text-ink-muted">{children}</div>
      ) : (
        <p className="mt-6 max-w-xl font-sans text-ink-muted">
          Content coming soon.
        </p>
      )}
    </main>
  );
}