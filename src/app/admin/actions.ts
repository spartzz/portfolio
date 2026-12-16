"use server";
import { randomBytes, scryptSync } from "node:crypto";
import { redirect } from "next/navigation";
import { allowAttempt, authConfigured, endSession, requireAdmin, startSession, verifyPassword } from "@/lib/auth";
import { deleteImageByUrl, deleteProject as dbDelete, deleteSnippet, getProject, renameCategory as dbRename, saveImage, saveProject as dbSave, saveSnippet as dbSaveSnippet, setSetting } from "@/lib/db";
import { languages } from "@/lib/highlight";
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

/* ───────── Snippets ───────── */
export async function saveSnippet(fd: FormData) {
  await requireAdmin();
  const old = str(fd, "oldSlug");
  const back = old ? `/admin/snippets/${old}` : "/admin/snippets/new";
  const fail = (m: string): never => redirect(`${back}?e=${encodeURIComponent(m)}`);
  const title = str(fd, "title");
  if (!title) fail("Give the snippet a title.");
  const slug = slugify(str(fd, "slug") || title);
  if (!slug) fail("The web address (slug) needs letters or numbers.");
  const language = str(fd, "language");
  if (!(language in languages)) fail("Choose a language from the list.");
  const code = String(fd.get("code") ?? "").replace(/\r\n/g, "\n").replace(/\s+$/, "");
  if (!code.trim()) fail("The code cannot be empty.");
  if (code.length > 50000) fail("The code is too long (50,000 characters maximum).");
  const updated = str(fd, "updated");
  try {
    await dbSaveSnippet({ slug, title, description: str(fd, "description"), language, category: str(fd, "category") || "General", code, updated: /^\d{4}-\d{2}-\d{2}$/.test(updated) ? updated : new Date().toISOString().slice(0, 10) }, old || undefined);
  } catch (e) { fail(e instanceof Error ? e.message : "Could not save."); }
  redirect("/admin/snippets?saved=1");
}
export async function removeSnippet(fd: FormData) {
  await requireAdmin();
  await deleteSnippet(str(fd, "slug"));
  redirect("/admin/snippets?deleted=1");
}

/* ───────── Categories ───────── */
export async function renameCategory(fd: FormData) {
  await requireAdmin();
  const from = str(fd, "from"), to = str(fd, "to").slice(0, 40);
  if (!from || !to) redirect("/admin/categories?e=" + encodeURIComponent("Enter a category name."));
  if (from !== to) await dbRename(from, to);
  redirect("/admin/categories?saved=1");
}

/* ───────── Site content ───────── */
const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);
export async function saveContent(fd: FormData) {
  await requireAdmin();
  const fail = (m: string): never => redirect(`/admin/content?e=${encodeURIComponent(m)}`);
  const cut = (k: string, n: number) => str(fd, k).slice(0, n);
  const url = (k: string, label: string) => { const v = str(fd, k); if (v && !/^https?:\/\//i.test(v)) fail(`${label} must start with https://`); return v; };
  const parts = (l: string, n: number, where: string) => {
    const p = l.split("|").map((x) => x.trim());
    if (p.length < n || p.slice(0, n).some((x) => !x)) fail(`This line in ${where} needs ${n} parts separated by |: ${l}`);
    return p;
  };
  const email = str(fd, "email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("That email address does not look right.");

  const siteValue = {
    name: cut("name", 40) || "Portfolio", role: cut("role", 40), headline: cut("headline", 160), intro: cut("intro", 400),
    github: url("github", "The GitHub link"), discord: url("discord", "The Discord link"), email,
    socials: lines(str(fd, "socials")).slice(0, 8).map((l) => { const [label, href] = parts(l, 2, "Other links"); if (!/^https?:\/\//i.test(href)) fail(`Link for ${label} must start with https://`); return { label, href }; }),
  };
  const stats = [0, 1, 2].map((i) => ({ value: cut(`sv${i}`, 12), label: cut(`sl${i}`, 40) })).filter((s) => s.value && s.label);
  const about = {
    intro: str(fd, "aIntro").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
    interests: str(fd, "aInterests").split(",").map((s) => s.trim()).filter(Boolean),
    technologies: lines(str(fd, "aTech")).map((l) => { const [g, rest] = l.split(":"); if (!g?.trim() || !rest?.trim()) fail(`Technologies: use "Group: item, item". Line: ${l}`); return { group: g.trim(), items: rest.split(",").map((s) => s.trim()).filter(Boolean) }; }),
    philosophy: lines(str(fd, "aPhil")).map((l) => { const [title, text] = parts(l, 2, "Philosophy"); return { title, text }; }),
    timeline: lines(str(fd, "aTime")).map((l) => { const [date, title, text] = parts(l, 3, "Timeline"); return { date, title, text }; }),
  };
  if (about.intro.length === 0) fail("Write at least one paragraph for the About introduction.");
  await setSetting("site", siteValue);
  await setSetting("stats", stats);
  await setSetting("about", about);
  redirect("/admin/content?saved=1");
}
