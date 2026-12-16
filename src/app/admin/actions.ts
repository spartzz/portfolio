"use server";
import { randomBytes, scryptSync } from "node:crypto";
import { redirect } from "next/navigation";
import { allowAttempt, authConfigured, endSession, requireAdmin, startSession, verifyPassword } from "@/lib/auth";
import { deleteImageByUrl, deleteProject as dbDelete, getProject, saveImage, saveProject as dbSave } from "@/lib/db";
import type { Project } from "@/content/site";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const link = (s: string) => (/^https?:\/\//i.test(s) ? s : undefined);
const sniff = (b: Buffer) =>
  b.subarray(0, 4).toString("hex") === "89504e47" ? "image/png" :
  b.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" :
  b.subarray(0, 4).toString() === "GIF8" ? "image/gif" :
  b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" ? "image/webp" : null;

export async function login(fd: FormData) {
  if (!authConfigured()) redirect("/admin/setup");
  if (!(await allowAttempt())) redirect("/admin/login?e=rate");
  if (!verifyPassword(String(fd.get("password") ?? ""))) { await new Promise((r) => setTimeout(r, 500)); redirect("/admin/login?e=bad"); }
  await startSession();
  redirect("/admin");
}
export async function logout() { await endSession(); redirect("/admin/login"); }

export async function makeCredentials(_prev: unknown, fd: FormData): Promise<{ error?: string; hash?: string; secret?: string }> {
  if (authConfigured()) return { error: "The admin is already set up." };
  const pw = String(fd.get("password") ?? "");
  if (pw.length < 12) return { error: "Use at least 12 characters." };
  const salt = randomBytes(16).toString("hex");
  return { hash: `${salt}.${scryptSync(pw, salt, 64).toString("hex")}`, secret: randomBytes(32).toString("hex") };
}

export async function saveProject(fd: FormData) {
  await requireAdmin();
  const old = str(fd, "oldSlug");
  const back = old ? `/admin/projects/${old}` : "/admin/projects/new";
  const fail = (m: string): never => redirect(`${back}?e=${encodeURIComponent(m)}`);

  const name = str(fd, "name");
  if (!name) fail("Give the project a name.");
  const slug = slugify(str(fd, "slug") || name);
  if (!slug) fail("The web address (slug) needs letters or numbers.");
  const status = str(fd, "status");
  const updated = str(fd, "updated");

  const existing = old ? await getProject(old) : null;
  let thumbnail = existing?.thumbnail;
  const file = fd.get("thumbnail");
  if (file instanceof File && file.size > 0) {
    if (file.size > 2 * 1024 * 1024) fail("The thumbnail must be under 2 MB.");
    const buf = Buffer.from(await file.arrayBuffer());
    const mime = sniff(buf);
    if (!mime) fail("The thumbnail must be a PNG, JPEG, WebP or GIF image.");
    await deleteImageByUrl(thumbnail);
    thumbnail = `/img/${await saveImage(mime as string, buf)}`;
  } else if (fd.get("removeThumb") === "on") {
    await deleteImageByUrl(thumbnail);
    thumbnail = undefined;
  }

  const project: Project = {
    slug, name, description: str(fd, "description"), category: str(fd, "category") || "General",
    details: str(fd, "details").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
    languages: str(fd, "languages").split(",").map((s) => s.trim()).filter(Boolean),
    version: str(fd, "version") || "1.0.0",
    updated: /^\d{4}-\d{2}-\d{2}$/.test(updated) ? updated : new Date().toISOString().slice(0, 10),
    status: status === "updating" || status === "discontinued" ? status : "active",
    featured: fd.get("featured") === "on", thumbnail,
    links: { source: link(str(fd, "source")), download: link(str(fd, "download")), demo: link(str(fd, "demo")) },
  };
  try { await dbSave(project, old || undefined); } catch (e) { fail(e instanceof Error ? e.message : "Could not save."); }
  redirect("/admin?saved=1");
}

export async function removeProject(fd: FormData) {
  await requireAdmin();
  await dbDelete(str(fd, "slug"));
  redirect("/admin?deleted=1");
}
