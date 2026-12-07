import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { CircleAlert } from "lucide-react"
import { StateView } from "@/components/StateView"
import { initializeApp } from "@/app/initializeApp"
import { connectionService } from "@/services/connection.service"
import "@/index.css"
import { getErrorMessage } from "@/api/errors"

const root = createRoot(document.getElementById("root")!)

const appLoader = (
  <div className="app-loader" role="status" aria-label="Loading">
    <div className="app-loader__spinner" />
  </div>
)

async function bootstrap() {
  connectionService.stop()
  root.render(appLoader)

  try {
    const [{ default: App }] = await Promise.all([
      import("@/app/App"),
      initializeApp(),
    ])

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
          description={getErrorMessage(error)}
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

void bootstrap()
