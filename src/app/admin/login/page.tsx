export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import { login } from "@/app/admin/actions";
import { Button } from "@/components/ui";
import { authConfigured, isAdmin } from "@/lib/auth";

const msg: Record<string, string> = { bad: "That password is not correct.", rate: "Too many attempts. Try again in 15 minutes." };

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  if (!authConfigured()) redirect("/admin/setup");
  if (await isAdmin()) redirect("/admin");
  const { e } = await searchParams;
  return (
    <main id="main" className="wrap grid min-h-dvh max-w-md content-center gap-6">
      <h1 className="t-h1">Sign in</h1>
      <form action={login} className="grid gap-4">
        <label className="grid gap-1.5"><span className="t-small">Password</span><input className="field" type="password" name="password" required autoFocus autoComplete="current-password" /></label>
        {e && msg[e] && <p role="alert" className="text-sm text-warn">{msg[e]}</p>}
        <div><Button type="submit">Sign in</Button></div>
      </form>
    </main>
  );
}
