"use client";
import type { ReactNode } from "react";

export function ConfirmButton({ message, children }: { message: string; children: ReactNode }) {
  return <button type="submit" className="btn btn-quiet btn-sm" onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>{children}</button>;
}
