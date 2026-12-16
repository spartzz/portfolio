import "server-only";
import postgres from "postgres";
import { cache } from "react";
import { projects as seed, site as siteDefaults, stats as statsDefaults, type Project } from "@/content/site";
import { about as aboutDefaults } from "@/content/about";
import { snippets as seedSnippets, type Snippet } from "@/content/snippets";

/* With no DATABASE_URL the public site falls back to the sample content in src/content/site.ts. */
export const dbConfigured = () => !!process.env.DATABASE_URL;
const g = globalThis as unknown as { _sql?: postgres.Sql };
const sql = () => (g._sql ??= postgres(process.env.DATABASE_URL!, { ssl: "prefer", max: 5, onnotice: () => {} }));

let ready: Promise<unknown> | undefined;
const init = () => (ready ??= (async () => {
  const q = sql();
  await q`create table if not exists projects (
    slug text primary key, name text not null, description text not null default '', details text[] not null default '{}',
    category text not null default 'General', languages text[] not null default '{}', version text not null default '1.0.0',
    updated date not null default current_date, status text not null default 'active', featured boolean not null default false,
    thumbnail text, link_source text, link_download text, link_demo text, created_at timestamptz not null default now())`;
  await q`create table if not exists images (id uuid primary key default gen_random_uuid(), mime text not null, data bytea not null, created_at timestamptz not null default now())`;
  await q`create table if not exists snippets (slug text primary key, title text not null, description text not null default '', language text not null default 'typescript', category text not null default 'General', code text not null default '', updated date not null default current_date, created_at timestamptz not null default now())`;
  await q`create table if not exists settings (key text primary key, value text not null)`;
})().catch((e) => { ready = undefined; throw e; }));

const cols = `slug, name, description, details, category, languages, version, updated::text as updated, status, featured, thumbnail, link_source, link_download, link_demo`;
type Row = Record<string, any>;
const toProject = (r: Row): Project => ({
  slug: r.slug, name: r.name, description: r.description, details: r.details, category: r.category, languages: r.languages,
  version: r.version, updated: r.updated, status: r.status, featured: r.featured, thumbnail: r.thumbnail ?? undefined,
  links: { source: r.link_source ?? undefined, download: r.link_download ?? undefined, demo: r.link_demo ?? undefined },
});

export async function getProjects(): Promise<Project[]> {
  if (!dbConfigured()) return seed;
  await init();
  return (await sql().unsafe(`select ${cols} from projects order by updated desc, created_at desc`)).map(toProject);
}
export async function getProject(slug: string) {
  if (!dbConfigured()) return seed.find((p) => p.slug === slug) ?? null;
  await init();
  const r = await sql().unsafe(`select ${cols} from projects where slug = $1`, [slug]);
  return r[0] ? toProject(r[0]) : null;
}

export async function saveProject(p: Project, oldSlug?: string) {
  await init();
  const q = sql();
  const arr = (a: string[]) => a;
  const v = [p.slug, p.name, p.description, arr(p.details ?? []), p.category, arr(p.languages), p.version, p.updated, p.status, !!p.featured, p.thumbnail ?? null, p.links.source ?? null, p.links.download ?? null, p.links.demo ?? null];
  try {
    if (oldSlug) {
      await q.unsafe(`update projects set slug=$1, name=$2, description=$3, details=$4::text[], category=$5, languages=$6::text[], version=$7, updated=$8::date, status=$9, featured=$10, thumbnail=$11, link_source=$12, link_download=$13, link_demo=$14 where slug=$15`, [...v, oldSlug] as never);
    } else {
      await q.unsafe(`insert into projects (slug,name,description,details,category,languages,version,updated,status,featured,thumbnail,link_source,link_download,link_demo) values ($1,$2,$3,$4::text[],$5,$6::text[],$7,$8::date,$9,$10,$11,$12,$13,$14)`, v as never);
    }
  } catch (e: any) {
    if (e?.code === "23505") throw new Error("A project with that web address (slug) already exists.");
    throw e;
  }
}
export async function deleteProject(slug: string) {
  await init();
  const r = await sql().unsafe(`delete from projects where slug = $1 returning thumbnail`, [slug]);
  await deleteImageByUrl(r[0]?.thumbnail);
}

export async function saveImage(mime: string, data: Buffer) {
  await init();
  const r = await sql().unsafe(`insert into images (mime, data) values ($1, $2) returning id`, [mime, data] as never);
  return r[0].id as string;
}
export async function getImage(id: string) {
  if (!dbConfigured()) return null;
  await init();
  const r = await sql().unsafe(`select mime, data from images where id = $1`, [id]);
  return r[0] ? { mime: r[0].mime as string, data: r[0].data as Buffer } : null;
}
export async function deleteImageByUrl(url?: string | null) {
  const id = url?.match(/^\/img\/([0-9a-f-]{36})$/)?.[1];
  if (id) await sql().unsafe(`delete from images where id = $1`, [id]);
}

/* ───────── Snippets ───────── */
const sCols = `slug, title, description, language, category, code, updated::text as updated`;
export async function getSnippets(): Promise<Snippet[]> {
  if (!dbConfigured()) return seedSnippets;
  await init();
  return (await sql().unsafe(`select ${sCols} from snippets order by updated desc, created_at desc`)) as unknown as Snippet[];
}
export async function getSnippet(slug: string): Promise<Snippet | null> {
  if (!dbConfigured()) return seedSnippets.find((s) => s.slug === slug) ?? null;
  await init();
  return ((await sql().unsafe(`select ${sCols} from snippets where slug = $1`, [slug]))[0] as unknown as Snippet) ?? null;
}
export async function saveSnippet(s: Snippet, oldSlug?: string) {
  await init();
  const v = [s.slug, s.title, s.description, s.language, s.category, s.code, s.updated];
  try {
    if (oldSlug) await sql().unsafe(`update snippets set slug=$1, title=$2, description=$3, language=$4, category=$5, code=$6, updated=$7::date where slug=$8`, [...v, oldSlug] as never);
    else await sql().unsafe(`insert into snippets (slug,title,description,language,category,code,updated) values ($1,$2,$3,$4,$5,$6,$7::date)`, v as never);
  } catch (e: any) {
    if (e?.code === "23505") throw new Error("A snippet with that web address (slug) already exists.");
    throw e;
  }
}
export async function deleteSnippet(slug: string) { await init(); await sql().unsafe(`delete from snippets where slug = $1`, [slug]); }

/* ───────── Categories (derived from projects and snippets) ───────── */
export async function getCategories(): Promise<{ name: string; projects: number; snippets: number }[]> {
  await init();
  const r = await sql().unsafe(`select category as name, sum(p)::int as projects, sum(s)::int as snippets from (select category, 1 as p, 0 as s from projects union all select category, 0, 1 from snippets) t group by category order by lower(category)`);
  return r as unknown as { name: string; projects: number; snippets: number }[];
}
export async function renameCategory(from: string, to: string) {
  await init();
  await sql().unsafe(`update projects set category = $2 where category = $1`, [from, to]);
  await sql().unsafe(`update snippets set category = $2 where category = $1`, [from, to]);
}

/* ───────── Editable site content ───────── */
export async function setSetting(key: string, value: unknown) {
  await init();
  await sql().unsafe(`insert into settings (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value`, [key, JSON.stringify(value)] as never);
}
export const getSiteContent = cache(async () => {
  const s: Record<string, any> = {};
  if (dbConfigured()) {
    try { await init(); for (const r of await sql().unsafe(`select key, value from settings`)) { try { s[r.key] = JSON.parse(r.value); } catch { /* ignore a damaged entry */ } } } catch { /* fall back to defaults */ }
  }
  return {
    site: { ...siteDefaults, ...(s.site ?? {}), url: siteDefaults.url } as typeof siteDefaults,
    stats: (s.stats ?? statsDefaults) as typeof statsDefaults,
    about: { ...aboutDefaults, ...(s.about ?? {}) } as typeof aboutDefaults,
  };
});
