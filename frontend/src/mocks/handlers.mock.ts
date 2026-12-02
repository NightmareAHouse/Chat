import { http, HttpResponse, delay } from "msw"
import { mockChats } from "./chat.mock.ts"

export const handlers = [
  http.get("/api/chats", async () => {
    await delay(500)

    return HttpResponse.json(mockChats)
  }),
]
