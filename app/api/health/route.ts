import { NextResponse } from "next/server";
import { getDbConfig, getPool } from "@/app/lib/db";

export async function GET() {
  const cfg = getDbConfig();
  const hasEnvHost = Boolean(process.env.DB_HOST?.trim());
  const hasEnvPassword = Boolean(process.env.DB_PASSWORD);

  try {
    const pool = getPool();
    await pool.query("SELECT 1");
    return NextResponse.json(
      {
        ok: true,
        host: cfg.host,
        port: cfg.port,
        database: cfg.database,
        ssl: Boolean(cfg.ssl),
        hasEnvHost,
        hasEnvPassword,
      },
      { status: 200 }
    );
  } catch (err) {
    const error = err as { code?: string; message?: string };
    return NextResponse.json(
      {
        ok: false,
        code: error.code ?? "UNKNOWN",
        message: error.message ?? "Connection failed",
        host: cfg.host,
        port: cfg.port,
        database: cfg.database,
        ssl: Boolean(cfg.ssl),
        hasEnvHost,
        hasEnvPassword,
      },
      { status: 500 }
    );
  }
}
