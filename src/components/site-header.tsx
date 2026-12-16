import Link from "next/link";
import { Button } from "@/components/ui";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-[1.65rem] leading-none tracking-tight">{site.name}</Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm sm:gap-6 sm:text-[0.9375rem]">
          {nav.map((n) => <Link key={n.href} href={n.href} className="navlink">{n.label}</Link>)}
          {site.github && <Button href={site.github} external size="sm" variant="line" className="hidden sm:inline-flex">GitHub</Button>}
        </nav>
      </div>
    </header>
  );
}
