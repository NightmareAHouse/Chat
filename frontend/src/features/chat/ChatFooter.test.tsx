import { beforeEach, describe, expect, it, vi } from "vitest"
import type { ComponentProps } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import ChatFooter from "@/features/chat/ChatFooter"
import { useChatStore } from "@/store/chat.store"
import { makeMessage } from "@/test/factories"

const initialChatState = useChatStore.getState()

beforeEach(() => {
  useChatStore.setState(initialChatState, true)
})

function setup(props: Partial<ComponentProps<typeof ChatFooter>> = {}) {
  const user = userEvent.setup()
  const onSend = vi
    .fn()
    .mockResolvedValue({ success: true, message: makeMessage() })

  render(
    <ChatFooter chatId="chat-1" onSend={onSend} isSending={false} {...props} />
  )

  return {
    user,
    onSend,
    input: screen.getByRole("textbox", { name: "Message" }),
    sendButton: screen.getByRole("button", { name: "Send message" }),
  }
}

describe("ChatFooter", () => {
  it("disables send button when message is empty", () => {
    const { sendButton } = setup()
    expect(sendButton).toBeDisabled()
  })

  it("sends message on Enter and clears the input", async () => {
    const { user, onSend, input } = setup()

    await user.type(input, "Hello{Enter}")
    expect(onSend).toHaveBeenCalledWith("Hello")
    expect(input).toHaveValue("")
  })

  it("keeps send button disabled for whitespace-only message", async () => {
    const { user, onSend, sendButton, input } = setup()

    await user.type(input, "      {Enter}")
    expect(onSend).not.toHaveBeenCalled()
    expect(sendButton).toBeDisabled()
  })

  it("does not send on Shift+Enter", async () => {
    const { user, onSend, input } = setup()

    await user.type(input, "Hello{Shift>}{Enter}{Enter}{/Shift}World!")
    expect(onSend).not.toHaveBeenCalled()
    expect(input).toHaveValue("Hello\n\nWorld!")
  })

  it("restores text and shows error when sending fails", async () => {
    const onSend = vi
      .fn()
      .mockResolvedValue({ success: false, error: "Failed to send message" })
    const { user, input } = setup({ onSend })

    await user.type(input, "Hello{Enter}")
    expect(onSend).toHaveBeenCalledWith("Hello")
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Failed to send message"
    )
    expect(input).toHaveValue("Hello")
  })
})
