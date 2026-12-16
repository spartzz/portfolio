import Link from "next/link";
import { logout } from "@/app/admin/actions";

const tabs = [["Projects", "/admin"], ["Snippets", "/admin/snippets"], ["Categories", "/admin/categories"], ["Site content", "/admin/content"]];

export function AdminBar() {
  return (
    <header className="border-b border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/admin" className="font-display text-[1.5rem] leading-none">Admin</Link>
          <nav aria-label="Admin" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {tabs.map(([l, h]) => <Link key={h} href={h} className="navlink">{l}</Link>)}
          </nav>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/" className="navlink">View site</Link>
          <form action={logout}><button type="submit" className="navlink cursor-pointer">Sign out</button></form>
        </div>
      </div>
    </header>
  );
}
