import type { ReactNode } from "react";

export function Rail({ id, title, note, children }: { id?: string; title: string; note?: string; children: ReactNode }) {
  return (
    <div className="wrap">
      <section id={id} className="rail scroll-mt-16">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="t-h2">{title}</h2>
          {note && <p className="t-small mt-2 max-w-[28ch]">{note}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </section>
    </div>
  );
}
