import "server-only";
import { Pool } from "pg";
import { growthConnection } from "./connection.mjs";

let pool: Pool | undefined;

export function growthDb() {
  if (!process.env.POSTGRES_URL) throw new Error("Growth storage is not configured.");
  return pool ??= new Pool({
    ...growthConnection(process.env.POSTGRES_URL),
    max: 3,
    idleTimeoutMillis: 5000,
    connectionTimeoutMillis: 5000,
  });
}
