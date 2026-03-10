import { db } from "@/lib/db";
import { messages, threads } from "@/lib/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const firstMessages: unknown[] = body.messages ?? [];

  const firstContent =
    firstMessages.length > 0 ? extractContent(firstMessages[0]) : "New conversation";
  const title = firstContent.slice(0, 80) || "New conversation";

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await db.insert(threads).values({ id, title, createdAt });

  for (let i = 0; i < firstMessages.length; i++) {
    const msg = firstMessages[i] as Record<string, unknown>;
    const msgId = (msg.id as string) ?? crypto.randomUUID();
    const role = (msg.role as string) ?? "user";
    await db.insert(messages).values({
      id: msgId,
      threadId: id,
      role,
      data: JSON.stringify(msg),
      position: i,
    });
  }

  return NextResponse.json({ id, title, createdAt });
}

function extractContent(msg: unknown): string {
  if (!msg || typeof msg !== "object") return "New conversation";
  const m = msg as Record<string, unknown>;
  if (typeof m.content === "string") return m.content;
  if (Array.isArray(m.content)) {
    const textPart = m.content.find(
      (p: unknown) => typeof p === "object" && p !== null && (p as Record<string, unknown>).type === "text",
    );
    if (textPart && typeof (textPart as Record<string, unknown>).text === "string") {
      return (textPart as Record<string, unknown>).text as string;
    }
  }
  return "New conversation";
}
