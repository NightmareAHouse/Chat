import { Outlet, useMatch } from "react-router-dom"
import Sidebar from "@/widgets/sidebar"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx"
import { useBreakpoint } from "@/hooks/useMediaQuerry.ts"
import { useEffect } from "react"
import { useChatStore } from "@/store/chat.store.ts"

export default function ChatLayout() {
  const isMobile = useBreakpoint("md", "down")
  const isDesktop = useBreakpoint("lg")
  const isChatOpened = useMatch("/chat/:id")

  const fetchChats = useChatStore((state) => state.fetchChats)

  useEffect(() => {
    void fetchChats()
  }, [fetchChats])

  if (isMobile) {
    return (
      <main className="h-dvh min-h-0">
        {isChatOpened ? <Outlet /> : <Sidebar />}
      </main>
    )
  }

  if (!isDesktop) {
    return (
      <div className="grid h-dvh grid-cols-[260px_minmax(0,1fr)]">
        <aside className="min-h-0 border-r bg-popover">
          <Sidebar />
        </aside>

        <main className="min-h-0 min-w-0 bg-primary-foreground">
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className="h-dvh">
      <ResizablePanelGroup className="flex h-dvh" orientation="horizontal">
        <ResizablePanel
          className="bg-popover"
          defaultSize="25%"
          minSize="25%"
          maxSize="35%"
        >
          <Sidebar />
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel className="bg-primary-foreground" defaultSize="80%">
          <main className="h-full min-h-0">
            <Outlet />
          </main>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
