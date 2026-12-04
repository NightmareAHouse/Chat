import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { LoaderCircle, CircleAlert } from "lucide-react"
import { StateView } from "@/components/stateView"
import { initializeApp } from "@/app/initializeApp.ts"
import { connectionService } from "@/services/connection.service"
import App from "@/app/App"
import "@/index.css"

const root = createRoot(document.getElementById("root")!)

async function bootstrap() {
  connectionService.stop()

  root.render(
    <div className="flex h-dvh" role="status">
      <StateView
        icon={LoaderCircle}
        title="Loading..."
        iconClassName="animate-spin text-primary"
      />
    </div>
  )

  try {
    await initializeApp()

    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    )
  } catch (error) {
    connectionService.stop()

    root.render(
      <div className="flex h-dvh" role="alert">
        <StateView
          icon={CircleAlert}
          title="Something went wrong"
          description={error instanceof Error ? error.message : "Unknown error"}
          iconClassName="text-destructive"
          action={{
            label: "Try again",
            onClick: () => void bootstrap(),
          }}
        />
      </div>
    )
  }
}

const handlePageHide = (event: PageTransitionEvent) => {
  if (!event.persisted) connectionService.stop()
}

window.addEventListener("pagehide", handlePageHide)

import.meta.hot?.dispose(() => {
  connectionService.stop()
  window.removeEventListener("pagehide", handlePageHide)
})

void bootstrap()
