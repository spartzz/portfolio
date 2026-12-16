"use client";
import { useState } from "react";

export function CopyButton({ code }: { code: string }) {
  const [s, setS] = useState<"idle" | "ok" | "err">("idle");
  async function copy() {
    try { await navigator.clipboard.writeText(code); setS("ok"); } catch { setS("err"); }
    setTimeout(() => setS("idle"), 1800);
  }
  return (
    <button type="button" onClick={copy} aria-live="polite" className="btn btn-line btn-sm min-w-[6.75rem]">
      {s === "ok" ? "Copied" : s === "err" ? "Copy failed" : "Copy code"}
    </button>
  );
}
