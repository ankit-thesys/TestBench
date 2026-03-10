import { db } from "@/lib/db";
import { threads } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  await db
    .update(threads)
    .set({ title: body.title })
    .where(eq(threads.id, id));

  const updated = await db.select().from(threads).where(eq(threads.id, id)).limit(1);
  if (!updated[0]) {
    return NextResponse.json({ error: "Thread not found" }, { status: 404 });
  }

  const row = updated[0];
  return NextResponse.json({ id: row.id, title: row.title, createdAt: row.createdAt });
}
