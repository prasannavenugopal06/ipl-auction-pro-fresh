import type { VercelRequest, VercelResponse } from "@vercel/node";
import { body, getSql, send } from "../_lib/db";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return send(res, 405, { error: "Method not allowed" });
  }

  const b = body(req);
  const roomCode = typeof b.roomCode === "string" ? b.roomCode.trim().toUpperCase() : "";
  const name = typeof b.name === "string" ? b.name.trim().slice(0, 24) : "";

  if (!/^[A-Z0-9]{6}$/.test(roomCode) || !name) {
    return send(res, 400, { error: "Enter a valid six-character room code and name." });
  }

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, room_code, mode, status, state
      FROM auction_rooms
      WHERE room_code = ${roomCode}
      LIMIT 1
    `;
    if (!rows.length) {
      return send(res, 404, { error: "Room not found." });
    }

    const room = rows[0] as {
      id: string;
      room_code: string;
      mode: string;
      status: string;
      state: Record<string, unknown>;
    };
    const state = room.state || {};
    const existing = Array.isArray(state.participants) ? state.participants : [];
    const participantId = crypto.randomUUID();
    const nextState = {
      ...state,
      participants: [...existing, { id: participantId, name, team: null }],
    };

    await sql`
      UPDATE auction_rooms
      SET state = ${JSON.stringify(nextState)}::jsonb,
          version = version + 1,
          updated_at = NOW()
      WHERE id = ${room.id}
    `;

    return send(res, 200, {
      id: room.id,
      roomCode: room.room_code,
      mode: room.mode,
      status: room.status,
      state: nextState,
      participantId,
    });
  } catch (error) {
    return send(res, 500, {
      error: error instanceof Error ? error.message : "Could not join room",
    });
  }
}
