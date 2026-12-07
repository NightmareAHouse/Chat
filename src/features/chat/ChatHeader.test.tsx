import { describe, expect, it, vi } from "vitest"
import type { ComponentProps } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import ChatHeader from "@/features/chat/ChatHeader"

function setup(props: Partial<ComponentProps<typeof ChatHeader>> = {}) {
  const user = userEvent.setup()
  const onToggleFavorite = vi.fn()

  render(
    <MemoryRouter>
      <ChatHeader
        title="General"
        chatId="chat-1"
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
        {...props}
      />
    </MemoryRouter>
  )

  return { user, onToggleFavorite }
}

describe("ChatHeader", () => {
  it("shows chat title as a heading", () => {
    setup()

    expect(screen.getByRole("heading", { name: "General" })).toBeInTheDocument()
  })

  it("calls onToggleFavorite when star button is clicked", async () => {
    const { user, onToggleFavorite } = setup()

    await user.click(screen.getByRole("button", { name: "Add to favorite" }))
    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
  })

  it("shows favorite state on the star button", () => {
    setup({ isFavorite: true })

    expect(
      screen.getByRole("button", { name: "Remove from favorite" })
    ).toHaveAttribute("aria-pressed", "true")
  })

  it("has a back link to the chat list", () => {
    setup()

    expect(screen.getByRole("link", { name: "Back to chat" })).toHaveAttribute(
      "href",
      "/chat"
    )
  })

  it("opens bot settings on menu click", async () => {
    const { user } = setup()

    await user.click(screen.getByRole("button", { name: "Bot settings" }))
    expect(
      await screen.findByRole("button", { name: "Bot settings" })
    ).toBeInTheDocument()
    screen.getByRole("checkbox", { name: "Enable automatic messages" })
  })
})
