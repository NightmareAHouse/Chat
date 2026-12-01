import { Outlet } from "react-router-dom"
import Sidebar from "@/components/sidebar.tsx"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx"

export default function ChatLayout() {
  return (
    <div className="h-dvh">
      <ResizablePanelGroup className="flex h-dvh" orientation="horizontal">
        <ResizablePanel
          className="bg-secondary"
          defaultSize="15%"
          minSize="10%"
          maxSize="35%"
        >
          <Sidebar />
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel className="bg-primary-foreground" defaultSize="85%">
          <main className="h-full min-h-0">
            <Outlet />
          </main>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
