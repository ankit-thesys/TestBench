import { db } from "@/lib/db";
import { messages } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { threadId, messages: msgs } = await req.json();

  if (!threadId || !Array.isArray(msgs)) {
    return NextResponse.json({ error: "threadId and messages required" }, { status: 400 });
  }

  await db.delete(messages).where(eq(messages.threadId, threadId));

  for (let i = 0; i < msgs.length; i++) {
    const msg = msgs[i] as Record<string, unknown>;
    await db.insert(messages).values({
      id: (msg.id as string) ?? crypto.randomUUID(),
      threadId,
      role: (msg.role as string) ?? "unknown",
      data: JSON.stringify(msg),
      position: i,
    });
  }

  return NextResponse.json({ ok: true });
}
