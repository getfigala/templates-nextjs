"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { entries } from "@/db/schema";

export async function addEntry(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim().slice(0, 80);
  const message = String(formData.get("message") ?? "").trim().slice(0, 500);
  if (!name || !message) return;
  await db.insert(entries).values({ name, message });
  revalidatePath("/");
}
