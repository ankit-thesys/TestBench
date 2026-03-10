import type { Message } from "@openuidev/react-headless";

export async function saveThreadMessages(threadId: string, messages: Message[]) {
  await fetch("/api/threads/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ threadId, messages }),
  });
}
