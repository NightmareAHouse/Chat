import { eventsApi } from "@/api/events.api"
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
  },

  stop() {
    controller?.abort()
    controller = null
  },
}
