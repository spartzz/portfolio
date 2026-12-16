import { AdminBar } from "@/components/admin/admin-bar";
import { requireAdmin } from "@/lib/auth";
import { dbConfigured } from "@/lib/db";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <AdminBar />
      <main id="main" className="wrap py-10 pb-24">
        {dbConfigured() ? children : (
          <div className="panel max-w-2xl space-y-3 p-6">
            <h1 className="t-h2">Connect the database</h1>
            <p className="t-body">Add a PostgreSQL database in Railway and give this service a DATABASE_URL variable that points to it.</p>
          </div>
        )}
      </main>
    </>
  );
}
