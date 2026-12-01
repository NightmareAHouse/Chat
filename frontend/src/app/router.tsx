import { createBrowserRouter, Navigate } from "react-router-dom"
import ChatLayout from "@/layouts/ChatLayout.tsx"
import ChatPage from "@/pages/ChatPage"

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
        path: ":id",
        element: <ChatPage />,
      },
    ],
  },
])
