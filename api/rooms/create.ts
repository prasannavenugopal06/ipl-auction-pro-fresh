import type { VercelRequest, VercelResponse } from "@vercel/node";
import { body, code, getSql, send } from "../_lib/db";

const names = ["CSK", "MI", "RCB", "KKR", "SRH", "RR", "DC", "PBKS", "GT", "LSG"];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return send(res, 405, { error: "Method not allowed" });
  }

  try {
    const b = body(req);
    const mode = b.mode === "mini" ? "mini" : "mega";
    const host = typeof b.host === "string" && b.host.trim()
      ? b.host.trim().slice(0, 24)
      : "Host";
    const id = crypto.randomUUID();
    const roomCode = code();
    const state = {
      host,
      participants: [{ id: "host", name: host, team: "CSK" }],
      teams: names.map((name) => ({
        name,
        owner: name === "CSK" ? "host" : null,
        purse: 120,
        squad: [],
      })),
      players: [],
      bids: [],
      log: ["Auction room created."],
    };

    const sql = getSql();
    await sql`
      INSERT INTO auction_rooms(id, room_code, mode, status, state)
      VALUES (${id}, ${roomCode}, ${mode}, 'lobby', ${JSON.stringify(state)}::jsonb)
    `;
    return send(res, 201, { id, roomCode, mode, status: "lobby", state });
  } catch (error) {
    return send(res, 500, {
      error: error instanceof Error ? error.message : "Room creation failed",
    });
  }
}
