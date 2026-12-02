import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { useChatStore } from "@/store/chat.store"
import "@/index.css"
import App from "@/app/App"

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
  await useChatStore.getState().fetchChats()

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}

void bootstrap()
