import type { MessageCreatedEvent } from "@/types/event.type"
import { API_URL } from "@/api/http.ts"

const wait = (ms: number, signal: AbortSignal): Promise<void> =>
  new Promise((resolve) => {
    if (signal.aborted) {
      resolve()
      return
    }

    const finish = () => {
      clearTimeout(timer)
      signal.removeEventListener("abort", finish)
      resolve()
    }

    const timer = setTimeout(finish, ms)

    signal.addEventListener("abort", finish, { once: true })
  })

export const eventsApi = {
  async connectWithRetry(
    token: string,
    onEvent: (event: MessageCreatedEvent) => void,
    signal: AbortSignal,
    onReconnect?: () => Promise<void>
  ): Promise<void> {
    let isConnected = false

    while (!signal.aborted) {
      try {
        await this.connect(token, onEvent, signal, async () => {
          if (isConnected) {
            await onReconnect?.()
          }

          isConnected = true
        })
      } catch (error) {
        if (signal.aborted) break

        console.error("SSE connection error:", error)
      }

      if (!signal.aborted) {
        await wait(3000, signal)
      }
    }
  },

  async connect(
    token: string,
    onEvent: (event: MessageCreatedEvent) => void,
    signal: AbortSignal,
    onConnected?: () => Promise<void>
  ): Promise<void> {
    const response = await fetch(`${API_URL}/events`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "text/event-stream",
      },
      signal,
    })

    if (!response.ok || !response.body) {
      throw new Error("Failed to connect to SSE")
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    let buffer = ""

    try {
      await onConnected?.()

      while (true) {
        const { done, value } = await reader.read()

        if (done) break

        buffer += decoder.decode(value, { stream: true })

        const events = buffer.split("\n\n")
        buffer = events.pop() ?? ""

        for (const event of events) {
          const data = event
            .split("\n")
            .find((line) => line.startsWith("data: "))

          if (!data) continue

          const parsedEvent = JSON.parse(data.slice(6)) as MessageCreatedEvent

          onEvent(parsedEvent)
        }
      }
    } finally {
      await reader.cancel().catch(() => {})
      reader.releaseLock()
    }
  },
}
