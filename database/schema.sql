CREATE TABLE IF NOT EXISTS auction_rooms (
 id TEXT PRIMARY KEY, room_code TEXT UNIQUE NOT NULL, mode TEXT NOT NULL DEFAULT 'mega',
 status TEXT NOT NULL DEFAULT 'lobby', version INTEGER NOT NULL DEFAULT 1,
 state JSONB NOT NULL DEFAULT '{}'::jsonb, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS auction_events (
 id BIGSERIAL PRIMARY KEY, room_id TEXT NOT NULL REFERENCES auction_rooms(id) ON DELETE CASCADE,
 event_type TEXT NOT NULL, payload JSONB NOT NULL DEFAULT '{}'::jsonb, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS auction_events_room_id_id_idx ON auction_events(room_id,id);