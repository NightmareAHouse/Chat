import { beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import Sidebar from "@/features/sidebar"
import { useChatStore } from "@/store/chat.store"
import { useSessionStore } from "@/store/session.store"
import { chatApi } from "@/api/chat.api"
import { makeChat } from "@/test/factories"

vi.mock("@/api/chat.api", () => ({
  chatApi: {
    getChats: vi.fn(),
    createChat: vi.fn(),
    setFavorite: vi.fn(),
    sendMessage: vi.fn(),
    markAsRead: vi.fn(),
  },
}))

const initialChatState = useChatStore.getState()

beforeEach(() => {
  vi.resetAllMocks()
  useChatStore.setState(initialChatState, true)
  useSessionStore.setState({
    user: { id: 1, createdAt: "2026-12-01T10:00:00.000Z" },
  })
})

function LocationDisplay() {
  const { pathname } = useLocation()
  return <div data-testid="location">{pathname}</div>
}

function setup(initialPath = "/chat") {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Sidebar />
      <LocationDisplay />
    </MemoryRouter>
  )

  return { user }
}

describe("Sidebar", () => {
  it("shows empty state when there are no chats", () => {
    setup()

    expect(screen.getByText("No chats yet")).toBeInTheDocument()
  })

  it("shows favorite chats first in the All tab", () => {
    useChatStore.setState({
      chats: [
        makeChat({
          id: "1",
          title: "Regular",
          updatedAt: "2026-12-02T10:00:00.000Z",
        }),
        makeChat({
          id: "2",
          title: "Favorite",
          isFavorite: true,
          updatedAt: "2026-12-01T10:00:00.000Z",
        }),
      ],
    })

    setup()

    const links = screen.getAllByRole("link")
    expect(links[0]).toHaveTextContent("Favorite")
    expect(links[1]).toHaveTextContent("Regular")
  })

  it("navigates to chat on click", async () => {
    useChatStore.setState({
      chats: [makeChat({ id: "chat-1", title: "General" })],
    })
    const { user } = setup()

    await user.click(screen.getByRole("link", { name: /General/ }))
    expect(screen.getByTestId("location")).toHaveTextContent("/chat/chat-1")
  })

  it("highlights active chat", () => {
    useChatStore.setState({
      chats: [
        makeChat({ id: "chat-1", title: "General" }),
        makeChat({ id: "chat-2", title: "Random" }),
      ],
    })

    setup("/chat/chat-1")

    expect(screen.getByRole("link", { name: /General/ })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("link", { name: /Random/ })).not.toHaveAttribute(
      "aria-current"
    )
  })

  it("shows only favorite chats in the Favorites tab", async () => {
    useChatStore.setState({
      chats: [
        makeChat({ id: "1", title: "Regular" }),
        makeChat({ id: "2", title: "Favorite", isFavorite: true }),
      ],
    })
    const { user } = setup()

    await user.click(screen.getByRole("tab", { name: "Favorites" }))

    const links = screen.getAllByRole("link")
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveTextContent("Favorite")
  })

  it("shows empty state in the Favorites tab when no favorites", async () => {
    useChatStore.setState({
      chats: [makeChat({ id: "1", title: "Regular" })],
    })
    const { user } = setup()

    await user.click(screen.getByRole("tab", { name: "Favorites" }))
    expect(screen.getByText("No favorite chats")).toBeInTheDocument()
    expect(screen.queryByRole("link")).not.toBeInTheDocument()
  })

  it("creates a chat and navigates to it", async () => {
    vi.mocked(chatApi.createChat).mockResolvedValue(
      makeChat({ id: "new", title: "New chat" })
    )
    const { user } = setup()

    await user.click(screen.getByRole("button", { name: "Add Chat" }))
    await user.type(await screen.findByLabelText("Chat name"), "New chat")
    await user.click(screen.getByRole("button", { name: "Create chat" }))
    expect(chatApi.createChat).toHaveBeenCalledWith("New chat")
    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent("/chat/new")
    )

    expect(screen.getByRole("link", { name: /New chat/ })).toBeInTheDocument()

    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })
})
