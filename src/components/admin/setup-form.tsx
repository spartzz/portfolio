"use client";
import { useActionState } from "react";
import { makeCredentials } from "@/app/admin/actions";
import { Button } from "@/components/ui";

export function SetupForm() {
  const [s, action] = useActionState(makeCredentials, {} as { error?: string; hash?: string; secret?: string });
  if (s.hash) {
    return (
      <div className="space-y-4">
        <p className="t-body">Add these two variables to your portfolio service in Railway, then wait for it to redeploy. Copy them now: this screen cannot show them again.</p>
        <textarea readOnly className="field t-code" rows={4} value={`ADMIN_PASSWORD_HASH=${s.hash}\nSESSION_SECRET=${s.secret}`} onFocus={(e) => e.currentTarget.select()} />
        <p className="t-small">Your password itself is never stored anywhere.</p>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <label className="grid gap-1.5"><span className="t-small">Choose an admin password (12 characters or more)</span>
        <input className="field" type="password" name="password" minLength={12} required autoComplete="new-password" /></label>
      {s.error && <p role="alert" className="text-warn text-sm">{s.error}</p>}
      <Button type="submit">Generate</Button>
    </form>
  );
}
