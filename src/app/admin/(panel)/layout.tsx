import { AdminBar } from "@/components/admin/admin-bar";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <><AdminBar /><main id="main" className="wrap py-10 pb-24">{children}</main></>;
}
