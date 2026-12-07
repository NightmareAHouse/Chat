import { delay, http, HttpResponse } from "msw"
import { getDatabase, saveDatabase } from "@/mocks/db/database.mock"
import {
  createSession,
  getSessionFromRequest,
} from "@/mocks/services/session.service"
import { subscribe } from "@/mocks/services/events.service"
import type { ChatInterface, CreateChatDto } from "@/types/chat.type"
import { errorResponse, notFound, unauthorized } from "@/mocks/utils"
import { addMessage } from "@/mocks/services/message/message.service"

const encoder = new TextEncoder()

const networkDelay = () => delay(300 + Math.random() * 700)

export const handlers = [
  http.get("/api/sessions", async ({ request }) => {
    await networkDelay()

    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

    return HttpResponse.json(session, { status: 200 })
  }),

  http.post("/api/sessions", async () => {
    await networkDelay()

    const session = createSession()

    return HttpResponse.json(session, { status: 201 })
  }),

  http.get("/api/chats", async ({ request }) => {
    await networkDelay()

    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

    const database = getDatabase()

    const chats = database.chats.filter(
      (chat) => chat.ownerId === session.user.id
    )

    return HttpResponse.json(chats, { status: 200 })
  }),

  http.post("/api/chats", async ({ request }) => {
    await networkDelay()

    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

    const body = (await request
      .json()
      .catch(() => null)) as CreateChatDto | null

    const title = typeof body?.title === "string" ? body.title.trim() : ""

    if (!title)
      return errorResponse(400, "BAD_REQUEST", "Chat name is required")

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
    await networkDelay()

    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

    const body = (await request.json().catch(() => null)) as {
      content?: string
    } | null

    const content = typeof body?.content === "string" ? body.content.trim() : ""

    if (!content)
      return errorResponse(400, "VALIDATION_ERROR", "Message cannot be empty")

    const message = addMessage(
      params.id as string,
      session.user.id,
      session.user.id,
      content
    )

    if (!message) return notFound("Chat")

    return HttpResponse.json(message, { status: 201 })
  }),

  http.patch("/api/chats/:id/favorite", async ({ params, request }) => {
    await networkDelay()

    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

    const body = (await request.json().catch(() => null)) as {
      isFavorite?: boolean
    } | null

    if (typeof body?.isFavorite !== "boolean")
      return errorResponse(400, "VALIDATION_ERROR", "Invalid favorite value")

    const database = getDatabase()

    const chat = database.chats.find(
      (chat) => chat.id === params.id && chat.ownerId === session.user.id
    )

    if (!chat) return notFound("Chat")

    chat.isFavorite = body.isFavorite

    saveDatabase(database)

    return HttpResponse.json({
      isFavorite: chat.isFavorite,
    })
  }),

  http.get("/api/events", ({ request }) => {
    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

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

  http.patch("/api/chats/:id/read", async ({ params, request }) => {
    await networkDelay()

    const session = getSessionFromRequest(request)

    if (!session) return unauthorized()

    const database = getDatabase()

    const chat = database.chats.find(
      (chat) => chat.id === params.id && chat.ownerId === session.user.id
    )

    if (!chat) return notFound("Chat")

    chat.lastReadMessageId = chat.lastMessage?.id ?? 0

    saveDatabase(database)

    return HttpResponse.json({
      lastReadMessageId: chat.lastReadMessageId,
    })
  }),
]
