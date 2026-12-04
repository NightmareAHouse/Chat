import { eventsApi } from "@/mocks/services/events/events.api"
import { botService } from "@/services/bot.service"
import { useChatStore } from "@/store/chat.store"

let controller: AbortController | null = null

export const connectionService = {
  start(token: string) {
    this.stop()

    const connection = new AbortController()

    controller = connection

    void eventsApi
      .connectWithRetry(
        token,
        (event) => {
          if (event.type === "message.created") {
            useChatStore.getState().receiveMessage(event.chatId, event.message)
          }
        },
        connection.signal,
        async () => {
          await useChatStore.getState().fetchChats()
        }
      )
      .catch(console.error)

    if (import.meta.env.VITE_ENABLE_MOCK === "true") {
      void botService.start(token, connection.signal).catch(console.error)
    }
  },

  stop() {
    controller?.abort()
    controller = null
  },
}
