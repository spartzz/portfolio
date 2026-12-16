import { CopyButton } from "@/components/copy-button";
import { Tag } from "@/components/ui";
import type { Tok } from "@/lib/highlight";

export function CodeFrame({ label, caption, lines, code, note }: { label: string; caption?: string; lines: Tok[][]; code: string; note?: string }) {
  return (
    <figure className="panel overflow-hidden">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="flex min-w-0 items-center gap-3"><Tag mono>{label}</Tag>{caption && <span className="t-data truncate font-mono">{caption}</span>}</span>
        <CopyButton code={code} />
      </figcaption>
      <pre className="t-code overflow-x-auto py-4" tabIndex={0}>
        <code className="cf-lines block">
          {lines.map((l, i) => (
            <span key={i} className="cf-line">
              <span className="cf-text">{l.length ? l.map((k, j) => <span key={j} style={{ color: k.c }}>{k.t}</span>) : " "}</span>
            </span>
          ))}
        </code>
      </pre>
      {note && <p className="t-data border-t border-line px-4 py-2.5">{note}</p>}
    </figure>
  );
}
