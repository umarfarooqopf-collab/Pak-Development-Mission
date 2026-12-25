import "server-only";
import mysql from "mysql2/promise";
import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { setupDatabase } from "./schema";

// Connection settings come only from environment variables (see .env.example).
// The pool and the one-time table setup are kept on globalThis so that dev
// hot reloads do not open extra connections.
const g = globalThis as unknown as { pdmPool?: Pool; pdmReady?: Promise<void> };

export function isDbConfigured() {
  return Boolean(process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER);
}

function getPool(): Pool {
  if (!g.pdmPool) {
    const host = process.env.DB_HOST || "";
    // MySQL 8's default login method may need the server's key. Fetching it is
    // only safe when the database is on this same machine (no network to tamper with).
    const loopback = host === "127.0.0.1" || host === "localhost" || host === "::1";
    g.pdmPool = mysql.createPool({
      allowPublicKeyRetrieval: loopback,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD ?? "",
      database: process.env.DB_NAME,
      charset: "utf8mb4",
      timezone: "Z",
      dateStrings: true,
      connectionLimit: 5,
      connectTimeout: 8000,
      enableKeepAlive: true,
    });
    // Store and read all timestamps in UTC; the admin panel shows them in Pakistan time.
    g.pdmPool.on("connection", (conn) => {
      conn.query("SET time_zone = '+00:00'");
    });
  }
  return g.pdmPool;
}

/** Returns the pool once the tables exist. Setup runs once per server process. */
export async function getDb(): Promise<Pool> {
  if (!isDbConfigured()) throw new Error("Database environment variables are not set");
  const pool = getPool();
  if (!g.pdmReady) {
    g.pdmReady = setupDatabase(pool).catch((err) => {
      g.pdmReady = undefined; // try again on the next request
      throw err;
    });
  }
  await g.pdmReady;
  return pool;
}

export async function query<T = RowDataPacket>(sql: string, params: unknown[] = []): Promise<T[]> {
  const pool = await getDb();
  const [rows] = await pool.query<RowDataPacket[]>(sql, params);
  return rows as T[];
}

export async function execute(sql: string, params: unknown[] = []): Promise<ResultSetHeader> {
  const pool = await getDb();
  const [result] = await pool.query<ResultSetHeader>(sql, params);
  return result;
}

/** Health check: true when a connection works. Never throws and never reveals details. */
export async function pingDb(): Promise<boolean> {
  if (!isDbConfigured()) return false;
  try {
    await getPool().query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}
