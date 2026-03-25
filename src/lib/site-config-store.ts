import { getPool } from "@/lib/db";
import { cloneDefaultSiteConfig, SiteConfig } from "@/lib/site-config";

const KEY = "site_config";

type SettingsRow = {
  key: string;
  value: unknown;
};

let initPromise: Promise<void> | null = null;

async function ensureTable(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_settings (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })();
  }
  await initPromise;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }

  if (isRecord(base)) {
    const output: Record<string, unknown> = { ...base };
    if (!isRecord(override)) {
      return output as T;
    }

    for (const key of Object.keys(base)) {
      output[key] = deepMerge((base as Record<string, unknown>)[key], override[key]);
    }

    return output as T;
  }

  return (override ?? base) as T;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  await ensureTable();
  const pool = getPool();
  const defaults = cloneDefaultSiteConfig();

  const result = await pool.query<SettingsRow>(
    `SELECT key, value FROM site_settings WHERE key = $1 LIMIT 1`,
    [KEY],
  );

  if (!result.rows[0]) {
    return defaults;
  }

  return deepMerge(defaults, result.rows[0].value);
}

export async function updateSiteConfig(config: SiteConfig): Promise<void> {
  await ensureTable();
  const pool = getPool();

  await pool.query(
    `
      INSERT INTO site_settings (key, value, updated_at)
      VALUES ($1, $2::jsonb, NOW())
      ON CONFLICT (key)
      DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `,
    [KEY, JSON.stringify(config)],
  );
}
