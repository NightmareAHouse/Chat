import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { useChatStore } from "@/store/chat.store.ts"
import "@/index.css"
import App from "@/app/App"
import { useSessionStore } from "@/store/session.store"
import { eventsApi } from "@/mocks/services/events/events.api.ts"
import { botService } from "@/services/bot.service.ts"

async function enableMocking() {
  console.log("DEV:", import.meta.env.DEV)
  console.log("MOCK:", import.meta.env.VITE_ENABLE_MOCK)

  if (!import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK !== "true")
    return

  const { worker } = await import("./mocks/browser.mock.ts")

  await worker.start({
    onUnhandledFrame: "bypass",
  })
}

async function bootstrap() {
  await enableMocking()
  await useSessionStore.getState().initializeSession()

  if (useSessionStore.getState().user) {
    await useChatStore.getState().fetchChats()
  }

  const token = useSessionStore.getState().token

  if (token) {
    const controller = new AbortController()

    void eventsApi
      .connect(
        token,
        (event) => {
          if (event.type === "message.created") {
            useChatStore.getState().receiveMessage(event.chatId, event.message)
          }
        },
        controller.signal
      )
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("SSE connection error:", error)
        }
      })

    if (token && import.meta.env.VITE_ENABLE_MOCK === "true") {
      const botController = new AbortController()

      void botService.start(token, botController.signal).catch(console.error)
    }
  }

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}

void bootstrap()
