import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString && process.env.NODE_ENV === "production") {
  console.warn("DATABASE_URL is not configured. CAFO will use its built-in demo content until it is provided.");
}
const globalForDb = globalThis as unknown as { sql?: ReturnType<typeof postgres> };
const sql = connectionString ? (globalForDb.sql ??= postgres(connectionString, { prepare: false, max: 5 })) : null;
export const db = sql ? drizzle(sql, { schema }) : null;
