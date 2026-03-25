import { randomUUID } from "node:crypto";
import { getPool } from "@/lib/db";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  publishedAt: string;
  updatedAt: string;
};

type BlogInput = {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  tags?: string[];
  published?: boolean;
};

type BlogRow = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: unknown;
  published: boolean;
  published_at: Date;
  updated_at: Date;
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map(String);
  }
  if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(String);
      }
    } catch {
      return [];
    }
  }
  return [];
}

function mapRow(row: BlogRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    tags: normalizeTags(row.tags),
    published: row.published,
    publishedAt: row.published_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

let initPromise: Promise<void> | null = null;

async function ensureTable(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS blog_posts (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          slug TEXT UNIQUE NOT NULL,
          excerpt TEXT NOT NULL,
          content TEXT NOT NULL,
          tags JSONB NOT NULL DEFAULT '[]'::jsonb,
          published BOOLEAN NOT NULL DEFAULT false,
          published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS blog_posts_published_idx
        ON blog_posts (published, published_at DESC);
      `);
    })();
  }

  await initPromise;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  await ensureTable();
  const pool = getPool();
  const result = await pool.query<BlogRow>(
    `SELECT * FROM blog_posts ORDER BY published_at DESC`,
  );
  return result.rows.map(mapRow);
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  await ensureTable();
  const pool = getPool();
  const result = await pool.query<BlogRow>(
    `SELECT * FROM blog_posts WHERE published = true ORDER BY published_at DESC`,
  );
  return result.rows.map(mapRow);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  await ensureTable();
  const pool = getPool();
  const result = await pool.query<BlogRow>(
    `SELECT * FROM blog_posts WHERE slug = $1 LIMIT 1`,
    [slug],
  );
  return result.rows[0] ? mapRow(result.rows[0]) : null;
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  await ensureTable();
  const pool = getPool();
  const result = await pool.query<BlogRow>(
    `SELECT * FROM blog_posts WHERE slug = $1 AND published = true LIMIT 1`,
    [slug],
  );
  return result.rows[0] ? mapRow(result.rows[0]) : null;
}

export async function createPost(input: BlogInput): Promise<BlogPost> {
  await ensureTable();
  const pool = getPool();

  const now = new Date();
  const baseSlug = toSlug(input.slug?.trim() || input.title);
  let slug = baseSlug;
  let i = 2;

  while (true) {
    const exists = await pool.query<{ slug: string }>(
      `SELECT slug FROM blog_posts WHERE slug = $1 LIMIT 1`,
      [slug],
    );
    if (exists.rows.length === 0) {
      break;
    }
    slug = `${baseSlug}-${i}`;
    i += 1;
  }

  const result = await pool.query<BlogRow>(
    `
      INSERT INTO blog_posts (id, title, slug, excerpt, content, tags, published, published_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9)
      RETURNING *
    `,
    [
      randomUUID(),
      input.title.trim(),
      slug,
      input.excerpt.trim(),
      input.content.trim(),
      JSON.stringify((input.tags ?? []).map((tag) => tag.trim()).filter(Boolean)),
      Boolean(input.published),
      now.toISOString(),
      now.toISOString(),
    ],
  );

  return mapRow(result.rows[0]);
}

export async function updatePost(slug: string, input: Partial<BlogInput>): Promise<BlogPost | null> {
  await ensureTable();
  const pool = getPool();

  const existing = await getPostBySlug(slug);
  if (!existing) {
    return null;
  }

  const nextTitle = typeof input.title === "string" ? input.title.trim() : existing.title;
  const nextSlugBase = typeof input.slug === "string" ? toSlug(input.slug) : toSlug(nextTitle);

  let nextSlug = existing.slug;
  if (input.slug || input.title) {
    nextSlug = nextSlugBase;
    let i = 2;
    while (true) {
      const check = await pool.query<{ slug: string }>(
        `SELECT slug FROM blog_posts WHERE slug = $1 AND id <> $2 LIMIT 1`,
        [nextSlug, existing.id],
      );
      if (check.rows.length === 0) {
        break;
      }
      nextSlug = `${nextSlugBase}-${i}`;
      i += 1;
    }
  }

  const result = await pool.query<BlogRow>(
    `
      UPDATE blog_posts
      SET
        title = $1,
        slug = $2,
        excerpt = $3,
        content = $4,
        tags = $5::jsonb,
        published = $6,
        updated_at = $7
      WHERE id = $8
      RETURNING *
    `,
    [
      nextTitle,
      nextSlug,
      typeof input.excerpt === "string" ? input.excerpt.trim() : existing.excerpt,
      typeof input.content === "string" ? input.content.trim() : existing.content,
      JSON.stringify(
        Array.isArray(input.tags)
          ? input.tags.map((tag) => tag.trim()).filter(Boolean)
          : existing.tags,
      ),
      typeof input.published === "boolean" ? input.published : existing.published,
      new Date().toISOString(),
      existing.id,
    ],
  );

  return result.rows[0] ? mapRow(result.rows[0]) : null;
}

export async function deletePost(slug: string): Promise<boolean> {
  await ensureTable();
  const pool = getPool();
  const result = await pool.query(`DELETE FROM blog_posts WHERE slug = $1`, [slug]);
  return (result.rowCount ?? 0) > 0;
}
