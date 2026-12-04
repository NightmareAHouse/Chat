import { createBrowserRouter, Navigate } from "react-router-dom"
import ChatLayout from "@/layouts/ChatLayout"
import ChatPage from "@/pages/ChatPage"
import { MessagesSquare } from "lucide-react"
import { StateView } from "@/components/stateView"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/chat" replace />,
  },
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
        element: <ChatPage />,
      },
    ],
  },
])
