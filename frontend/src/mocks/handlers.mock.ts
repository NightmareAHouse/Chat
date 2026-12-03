import { http, HttpResponse, delay } from "msw"
import { getDatabase, saveDatabase } from "@/mocks/db/database.mock"
import {
  createSession,
  getSessionFromRequest,
} from "@/mocks/services/sessions/session.service"
import type { MessageInterface } from "@/types/messages.type"
import { publish, subscribe } from "@/mocks/services/events/events.service.ts"
import { BOT_USER_ID } from "@/constants/user.constants.ts"
import type { ChatInterface, CreateChatDto } from "@/types/chat.type.ts"

const encoder = new TextEncoder()

export const handlers = [
  http.get("/api/sessions", ({ request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    return HttpResponse.json(session, { status: 200 })
  }),

  http.post("/api/sessions", () => {
    const session = createSession()

    return HttpResponse.json(session, { status: 201 })
  }),

  http.get("/api/chats", async ({ request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    const database = getDatabase()

    await delay(500)

    const chats = database.chats.filter(
      (chat) => chat.ownerId === session.user.id
    )

    return HttpResponse.json(chats, { status: 200 })
  }),

  http.post("/api/chats", async ({ request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    const body = (await request
      .json()
      .catch(() => null)) as CreateChatDto | null

    const title = typeof body?.title === "string" ? body.title.trim() : ""

    if (!title)
      return HttpResponse.json(
        { message: "Chat name is required" },
        { status: 400 }
      )

    const database = getDatabase()
    const date = new Date().toISOString()

    const newChat: ChatInterface = {
      id: crypto.randomUUID(),
      ownerId: session.user.id,
      title,
      isFavorite: false,
      messages: [],
      lastMessage: null,
      lastReadMessageId: 0,
      createdAt: date,
      updatedAt: date,
    }

    database.chats.push(newChat)

    saveDatabase(database)

    return HttpResponse.json(newChat, { status: 201 })
  }),

  http.post("/api/chats/:id/messages", async ({ params, request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    const body = (await request.json().catch(() => null)) as {
      content?: string
      userId?: number
    } | null

    const userId = body?.userId

    const content = typeof body?.content === "string" ? body.content.trim() : ""

    if (!content)
      return HttpResponse.json(
        { message: "Message cannot be empty" },
        { status: 400 }
      )

    if (typeof userId !== "number")
      return HttpResponse.json({ message: "Invalid user ID" }, { status: 400 })

    if (userId !== session.user.id && userId !== BOT_USER_ID)
      return HttpResponse.json({ message: "Forbidden" }, { status: 403 })

    const database = getDatabase()

    const chat = database.chats.find(
      (chat) => chat.id === params.id && chat.ownerId === session.user.id
    )

    if (!chat)
      return HttpResponse.json({ message: "Chat not found" }, { status: 404 })

    const message: MessageInterface = {
      id: Math.max(0, ...chat.messages.map((message) => message.id)) + 1,
      userId: userId,
      content,
      createdAt: new Date().toISOString(),
    }

    chat.messages.push(message)
    chat.lastMessage = message
    chat.updatedAt = message.createdAt

    await delay(5000)

    saveDatabase(database)

    publish(session.user.id, {
      type: "message.created",
      chatId: chat.id,
      message,
    })

    return HttpResponse.json(message, { status: 201 })
  }),

  http.patch("/api/chats/:id/favorite", async ({ params, request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    const body = (await request.json().catch(() => null)) as {
      isFavorite?: boolean
    } | null

    if (typeof body?.isFavorite !== "boolean")
      return HttpResponse.json(
        { message: "Invalid favorite value" },
        { status: 400 }
      )

    const database = getDatabase()

    const chat = database.chats.find(
      (chat) => chat.id === params.id && chat.ownerId === session.user.id
    )

    if (!chat)
      return HttpResponse.json({ message: "Chat not found" }, { status: 404 })

    chat.isFavorite = body.isFavorite

    saveDatabase(database)

    return HttpResponse.json({
      isFavorite: chat.isFavorite,
    })
  }),

  http.get("/api/events", ({ request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    let unsubscribe: (() => void) | undefined

    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode(": connected\n\n"))

        unsubscribe = subscribe(session.user.id, (event) => {
          const data = `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`

          controller.enqueue(encoder.encode(data))
        })
      },

      cancel() {
        unsubscribe?.()
      },
    })

    return new HttpResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
      },
    })
  }),

  http.patch("/api/chats/:id/read", ({ params, request }) => {
    const session = getSessionFromRequest(request)

    if (!session)
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 })

    const database = getDatabase()

    const chat = database.chats.find(
      (chat) => chat.id === params.id && chat.ownerId === session.user.id
    )

    if (!chat)
      return HttpResponse.json({ message: "Chat not found" }, { status: 404 })

    chat.lastReadMessageId = chat.lastMessage?.id ?? 0

    saveDatabase(database)

    return HttpResponse.json({
      lastReadMessageId: chat.lastReadMessageId,
    })
  }),
]
