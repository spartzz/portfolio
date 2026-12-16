import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "admin_session";
const DAYS = 7;

export const authConfigured = () => !!process.env.ADMIN_PASSWORD_HASH && (process.env.SESSION_SECRET?.length ?? 0) >= 32;
const sign = (v: string) => createHmac("sha256", process.env.SESSION_SECRET ?? "").update(v).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function verifyPassword(pw: string) {
  const [salt, hash] = (process.env.ADMIN_PASSWORD_HASH ?? "").split(".");
  if (!salt || !hash) return false;
  const a = scryptSync(pw, salt, 64), b = Buffer.from(hash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function startSession() {
  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: DAYS * 86400 });
}
export async function endSession() { (await cookies()).delete(COOKIE); }

export async function isAdmin() {
  if (!authConfigured()) return false;
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return !!exp && !!sig && same(sig, sign(exp)) && Number(exp) > Date.now();
}
export async function requireAdmin() { if (!(await isAdmin())) redirect("/admin/login"); }

// Basic brute-force guard: 8 attempts per 15 minutes per IP (per server process).
const tries = new Map<string, { n: number; t: number }>();
export async function allowAttempt() {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const now = Date.now(), e = tries.get(ip);
  if (!e || now - e.t > 9e5) { tries.set(ip, { n: 1, t: now }); return true; }
  return ++e.n <= 8;
}
