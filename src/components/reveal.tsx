"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Fades content in once, when it first enters the viewport. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.reveal = "in"; io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-reveal="" style={{ "--d": `${delay}ms` } as React.CSSProperties} className={className}>{children}</div>;
}
