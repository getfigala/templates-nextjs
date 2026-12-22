import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";

// Figala's health check: the app answers and the database is reachable.
export async function GET() {
  await connection();
  await db.execute(sql`select 1`);
  return Response.json({ ok: true });
}
