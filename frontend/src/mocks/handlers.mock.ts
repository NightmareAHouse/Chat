import { http, HttpResponse, delay } from "msw"
import { mockChats } from "./chat.mock.ts"
import type { MessageInterface } from "@/types/messages.type.ts"

export const handlers = [
  http.get("/api/chats", async () => {
    await delay(500)

    return HttpResponse.json(mockChats)
  }),

  http.post("/api/chats/:id/messages", async ({ params, request }) => {
    const chat = mockChats.find((chat) => chat.id === params.id)

    if (!chat) {
      return HttpResponse.json({ message: "Chat not found" }, { status: 404 })
    }

    const body = (await request.json()) as { content?: string }
    const content = typeof body?.content === "string" ? body.content.trim() : ""

    if (!content) {
      return HttpResponse.json(
        { message: "Message cannot be empty" },
        { status: 400 }
      )
    }

    const message: MessageInterface = {
      id: Math.max(0, ...chat.messages.map((message) => message.id)) + 1,
      content,
      role: "user",
      createdAt: new Date().toISOString(),
    }

    chat.messages.push(message)
    chat.lastMessage = message
    chat.updatedAt = message.createdAt

    await delay(5000)

    return HttpResponse.json(message, { status: 201 })
  }),
]
