import { readFile } from "node:fs/promises";
import pg from "pg";
import { growthConnection } from "../src/lib/growth/connection.mjs";

// Use the existing Vercel-side Supabase credentials; never print them.
if (process.env.AMAJ_SETUP_GROWTH === "1") {
  const connectionString = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
  if (!connectionString) throw new Error("Growth setup: a Postgres connection is not configured.");
  const client = new pg.Client({ ...growthConnection(connectionString), connectionTimeoutMillis: 8000 });
  try {
    await client.connect();
    await client.query("begin");
    await client.query("set local lock_timeout = '5s'");
    await client.query("select pg_advisory_xact_lock(450178112053)");
    const migration = new URL("../supabase/migrations/20261220000100_amaj_growth.sql", import.meta.url);
    await client.query(await readFile(migration, "utf8"));
    await client.query("commit");
    console.log("Amaj growth schema is ready.");
  } catch {
    await client.query("rollback").catch(() => undefined);
    throw new Error("Growth setup: database migration failed.");
  } finally {
    await client.end();
  }
}

if (process.env.VERCEL_ENV === "production") {
  const url = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
  if (!url) throw new Error("Missing production database connection.");
  const db = new pg.Client({ ...growthConnection(url), connectionTimeoutMillis: 10000 });
  try {
    await db.connect();
    await db.query("begin");
    await db.query("set local lock_timeout = '5s'");
    await db.query(await readFile(new URL("../supabase/migrations/20261220000200_education_guides.sql", import.meta.url), "utf8"));
    await db.query("commit");
    console.log("Education guides migration complete.");
  } catch (error) {
    throw new Error("Education migration failed: " + error.code);
  } finally {
    await db.end();
  }
}
