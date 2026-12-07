import { beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import CreateChatDialog from "@/features/sidebar/CreateChatDialog"
import { useChatStore } from "@/store/chat.store"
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
})

function LocationDisplay() {
  const { pathname } = useLocation()
  return <div data-testid="location">{pathname}</div>
}

async function setup() {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/chat"]}>
      <CreateChatDialog />
      <LocationDisplay />
    </MemoryRouter>
  )

  await user.click(screen.getByRole("button", { name: "Add Chat" }))

  return {
    user,
    input: await screen.findByLabelText("Chat name"),
    submitButton: screen.getByRole("button", { name: "Create chat" }),
  }
}

describe("CreateChatDialog", () => {
  it("disables submit button when name is empty or whitespace", async () => {
    const { user, input, submitButton } = await setup()

    expect(submitButton).toBeDisabled()

    await user.type(input, "   ")
    expect(submitButton).toBeDisabled()
  })

  it("creates chat with trimmed name and navigates to it", async () => {
    vi.mocked(chatApi.createChat).mockResolvedValue(
      makeChat({ id: "new", title: "New chat" })
    )
    const { user, input, submitButton } = await setup()

    await user.type(input, "  New chat  ")
    await user.click(submitButton)

    expect(chatApi.createChat).toHaveBeenCalledWith("New chat")
    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent("/chat/new")
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("shows loading state while chat is being created", async () => {
    let resolveCreate!: (chat: ReturnType<typeof makeChat>) => void
    vi.mocked(chatApi.createChat).mockReturnValue(
      new Promise((resolve) => {
        resolveCreate = resolve
      })
    )
    const { user, input, submitButton } = await setup()

    await user.type(input, "New chat")
    await user.click(submitButton)

    expect(screen.getByRole("button", { name: "Creating..." })).toBeDisabled()

    resolveCreate(makeChat({ id: "new", title: "New chat" }))
    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent("/chat/new")
    )
  })

  it("shows error and keeps dialog open when creation fails", async () => {
    vi.mocked(chatApi.createChat).mockRejectedValue(
      new Error("Chat name is required")
    )
    const { user, input, submitButton } = await setup()

    await user.type(input, "New chat")
    await user.click(submitButton)

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Chat name is required"
    )
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    expect(input).toHaveValue("New chat")
    expect(screen.getByTestId("location").textContent).toBe("/chat")
  })

  it("clears name and error after closing the dialog", async () => {
    vi.mocked(chatApi.createChat).mockRejectedValue(new Error("Failed"))
    const { user, input, submitButton } = await setup()

    await user.type(input, "New chat")
    await user.click(submitButton)
    await screen.findByRole("alert")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )

    await user.click(screen.getByRole("button", { name: "Add Chat" }))
    expect(await screen.findByLabelText("Chat name")).toHaveValue("")
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})
