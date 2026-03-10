import { db } from "@/lib/db";
import { threads } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const rows = await db.select().from(threads).orderBy(desc(threads.createdAt));
  const result = rows.map((r) => ({
    id: r.id,
    title: r.title,
    createdAt: r.createdAt,
  }));
  return NextResponse.json({ threads: result });
}
