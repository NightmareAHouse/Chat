import { useSessionStore } from "@/store/session.store"
import { useChatStore } from "@/store/chat.store"
import { connectionService } from "@/services/connection.service"

async function enableMocking() {
  if (import.meta.env.VITE_ENABLE_MOCK !== "true") return

  const { worker } = await import("@/mocks/browser.mock")

  await worker.start({
    onUnhandledFrame: "bypass",
  })
}

export async function initializeApp(): Promise<void> {
  await enableMocking()

  await useSessionStore.getState().initializeSession()

  const { user, token, error: sessionError } = useSessionStore.getState()

  if (!user || !token || sessionError) {
    throw new Error(sessionError ?? "Failed to initialize session")
  }

  await useChatStore.getState().fetchChats()

  const { error: chatError } = useChatStore.getState()

  if (chatError) throw new Error(chatError)

  if (import.meta.env.VITE_ENABLE_MOCK === "true") {
    const { startMessageBot } =
      await import("@/mocks/services/message/bot.service")
    startMessageBot(user.id)
  }

  connectionService.start(token)
}
