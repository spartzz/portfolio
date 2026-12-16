import Link from "next/link";
import { logout } from "@/app/admin/actions";

export function AdminBar() {
  return (
    <header className="border-b border-line">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/admin" className="font-display text-[1.5rem] leading-none">Admin</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="navlink">View site</Link>
          <form action={logout}><button type="submit" className="navlink cursor-pointer">Sign out</button></form>
        </nav>
      </div>
    </header>
  );
}
