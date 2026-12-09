import type { VercelRequest, VercelResponse } from "@vercel/node";
import { body, getSql, send } from "../_lib/db";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const id = typeof req.query.roomId === "string" ? req.query.roomId : "";
  if (!/^[a-zA-Z0-9-]{10,80}$/.test(id)) {
    return send(res, 400, { error: "Invalid room ID." });
  }

  try {
    const sql = getSql();

    if (req.method === "GET") {
      const rows = await sql`
        SELECT id, room_code, mode, status, version, state, updated_at
        FROM auction_rooms
        WHERE id = ${id}
        LIMIT 1
      `;
      return rows.length
        ? send(res, 200, rows[0])
        : send(res, 404, { error: "Room not found." });
    }

    if (req.method === "POST") {
      const b = body(req);
      if (!b.state || typeof b.state !== "object" || Array.isArray(b.state)) {
        return send(res, 400, { error: "Valid state is required." });
      }

      const rows = await sql`
        UPDATE auction_rooms
        SET state = ${JSON.stringify(b.state)}::jsonb,
            status = ${typeof b.status === "string" ? b.status : "lobby"},
            version = version + 1,
            updated_at = NOW()
        WHERE id = ${id}
        RETURNING id, room_code, mode, status, version, state, updated_at
      `;
      return rows.length
        ? send(res, 200, rows[0])
        : send(res, 404, { error: "Room not found." });
    }

    return send(res, 405, { error: "Method not allowed" });
  } catch (error) {
    return send(res, 500, {
      error: error instanceof Error ? error.message : "Room request failed",
    });
  }
}
