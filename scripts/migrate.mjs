import postgres from 'postgres';
import { readFile, readdir } from 'node:fs/promises';

const inheritedEnvKeys = new Set(Object.keys(process.env));
for (const envFile of ['.env', '.env.local']) {
  try {
    const env = await readFile(envFile, 'utf8');
    for (const line of env.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && !inheritedEnvKeys.has(match[1])) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    }
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
}

if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in .env.local before running migrations.');
const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
try {
  await sql`
    CREATE TABLE IF NOT EXISTS "cafo_migrations" (
      "filename" text PRIMARY KEY NOT NULL,
      "applied_at" timestamptz NOT NULL DEFAULT now()
    )
  `;
  const migrations = (await readdir(new URL('../drizzle/', import.meta.url)))
    .filter(filename => /^\d+_[\w-]+\.sql$/.test(filename))
    .sort();
  for (const filename of migrations) {
    const [existing] = await sql`SELECT "filename" FROM "cafo_migrations" WHERE "filename" = ${filename}`;
    if (existing) continue;

    const migration = await readFile(new URL(`../drizzle/${filename}`, import.meta.url), 'utf8');
    await sql.begin(async transaction => {
      const [alreadyApplied] = await transaction`SELECT "filename" FROM "cafo_migrations" WHERE "filename" = ${filename}`;
      if (alreadyApplied) return;
      await transaction.unsafe(migration);
      await transaction`INSERT INTO "cafo_migrations" ("filename") VALUES (${filename})`;
    });
    console.log(`Applied migration ${filename}.`);
  }
  console.log('CAFO database migrations completed.');
} finally {
  await sql.end();
}
