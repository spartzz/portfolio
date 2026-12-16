export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import { SetupForm } from "@/components/admin/setup-form";
import { authConfigured } from "@/lib/auth";

export default function Setup() {
  if (authConfigured()) redirect("/admin/login");
  return (
    <main id="main" className="wrap grid min-h-dvh max-w-xl content-center gap-6">
      <h1 className="t-h1">Set up the admin</h1>
      <p className="t-body">The admin is not protected yet. Choose a password and this page will create the two secret values you add to Railway. After that, this page switches itself off.</p>
      <SetupForm />
    </main>
  );
}
