import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getSql, send } from "./_lib/db";

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return send(res, 200, { ok: true, database: "connected" });
  } catch (error) {
    return send(res, 503, {
      ok: false,
      error: error instanceof Error ? error.message : "Database unavailable",
    });
  }
}
