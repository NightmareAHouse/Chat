import type { MessageCreatedEvent } from "@/types/event.type"

export const eventsApi = {
  async connect(
    token: string,
    onEvent: (event: MessageCreatedEvent) => void,
    signal: AbortSignal
  ): Promise<void> {
    const response = await fetch("/api/events", {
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
