import { createBrowserRouter, Navigate } from "react-router-dom"
import ChatLayout from "@/layouts/ChatLayout"
import { LoaderCircle, MessagesSquare } from "lucide-react"
import { StateView } from "@/components/StateView"
import { Suspense } from "react"
import { ChatPage } from "@/app/lazyPages"

const chatPageFallback = (
  <div className="flex h-full" role="status">
    <StateView
      icon={LoaderCircle}
      title="Loading chat..."
      iconClassName="animate-spin text-primary"
    />
  </div>
)

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/chat" replace />,
  },

  { path: "*", element: <Navigate to="/chat" replace /> },

  {
    path: "/chat",
    element: <ChatLayout />,
    children: [
      {
        index: true,
        element: (
          <div className="flex h-full">
            <StateView
              icon={MessagesSquare}
              title="Welcome to Chat"
              description="Select a chat to start a conversation."
            />
          </div>
        ),
      },
      {
        path: ":id",
        element: (
          <Suspense fallback={chatPageFallback}>
            <ChatPage />
          </Suspense>
        ),
      },
    ],
  },
])
