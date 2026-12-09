import { neon } from "@neondatabase/serverless";
import type { VercelRequest, VercelResponse } from "@vercel/node";

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url || !/^postgres(ql)?:\/\//i.test(url)) {
    throw new Error("DATABASE_URL is missing or is not a valid PostgreSQL URL.");
  }
  return neon(url);
}

export function send(res: VercelResponse, status: number, data: unknown) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.status(status).send(data);
}

export function body(req: VercelRequest): Record<string, unknown> {
  return req.body && typeof req.body === "object" && !Array.isArray(req.body)
    ? req.body as Record<string, unknown>
    : {};
}

export function code() {
  return Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");
}
