import type { Metadata } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HideOnAdmin } from "@/components/hide-on-admin";
import { site as defaults } from "@/content/site";
import { getSiteContent } from "@/lib/db";

// Site content is editable from the admin, so pages are rendered on request.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSiteContent();
  const title = `${site.name} · ${site.role}`;
  return {
    metadataBase: new URL(defaults.url),
    title: { default: title, template: `%s · ${site.name}` },
    description: site.intro,
    openGraph: { title, description: site.intro, type: "website" },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <HideOnAdmin><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[6px] focus:bg-fg focus:px-4 focus:py-2 focus:text-ink">Skip to content</a></HideOnAdmin>
        <HideOnAdmin><SiteHeader /></HideOnAdmin>
        {children}
        <HideOnAdmin><SiteFooter /></HideOnAdmin>
      </body>
    </html>
  );
}
