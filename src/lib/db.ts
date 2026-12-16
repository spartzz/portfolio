import "server-only";
import postgres from "postgres";
import { projects as seed, type Project } from "@/content/site";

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
