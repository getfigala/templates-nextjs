import { connection } from "next/server";
import { count, desc } from "drizzle-orm";
import { db } from "@/db";
import { entries, visits } from "@/db/schema";
import { addEntry } from "./actions";

export default async function Home() {
  await connection();
  await db.insert(visits).values({});
  const [{ total }] = await db.select({ total: count() }).from(visits);
  const latest = await db.select().from(entries).orderBy(desc(entries.createdAt)).limit(20);

  return (
    <main>
      <h1>Guestbook</h1>
      <p>Visits: {total}</p>
      <form action={addEntry} style={{ display: "grid", gap: 8, marginBottom: 24 }}>
        <input name="name" placeholder="Your name" required />
        <textarea name="message" placeholder="Say hello" required />
        <button type="submit">Sign the guestbook</button>
      </form>
      <ul>
        {latest.map((e) => (
          <li key={e.id}>
            <strong>{e.name}</strong>: {e.message}
          </li>
        ))}
      </ul>
    </main>
  );
}
