import { beforeEach, describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import BotSettingsPopover from "@/features/chat/BotSettingsPopover"
import { useBotStore } from "@/store/bot.store"

const initialBotState = useBotStore.getState()

beforeEach(() => {
  localStorage.clear()
  useBotStore.setState(initialBotState, true)
})

async function setup(chatId = "chat-1") {
  const user = userEvent.setup()

  render(<BotSettingsPopover chatId={chatId} />)

  await user.click(screen.getByRole("button", { name: "Bot settings" }))
  await screen.findByRole("heading", { name: "Bot settings" })

  return {
    user,
    checkbox: screen.getByRole("checkbox", {
      name: "Enable automatic messages",
    }),
    intervalInput: screen.getByLabelText("Message interval"),
  }
}

describe("BotSettingsPopover", () => {
  it("has auto messages disabled by default", async () => {
    const { checkbox, intervalInput } = await setup()

    expect(checkbox).not.toBeChecked()
    expect(intervalInput).toBeDisabled()
  })

  it("enables interval input and saves autoWrite when checkbox is clicked", async () => {
    const { user, checkbox, intervalInput } = await setup()

    await user.click(checkbox)
    expect(intervalInput).toBeEnabled()

    const botStore = useBotStore.getState()
    expect(botStore.settings["chat-1"]?.autoWrite).toBe(true)
  })

  it("saves interval value to the store", async () => {
    const { user, checkbox, intervalInput } = await setup()

    await user.click(checkbox)
    expect(intervalInput).toBeEnabled()

    await user.clear(intervalInput)
    await user.type(intervalInput, "3")
    const botStore = useBotStore.getState()
    expect(intervalInput).toHaveValue(3)
    expect(botStore.settings["chat-1"]?.interval).toBe("3")
  })

  it("replaces interval below 1 with 1", async () => {
    const { user, checkbox, intervalInput } = await setup()

    await user.click(checkbox)
    expect(intervalInput).toBeEnabled()

    await user.clear(intervalInput)
    await user.type(intervalInput, "0")
    const botStore = useBotStore.getState()
    expect(intervalInput).toHaveValue(1)
    expect(botStore.settings["chat-1"]?.interval).toBe("1")
  })

  it("shows saved settings for the chat", async () => {
    useBotStore.setState({
      settings: { "chat-1": { autoWrite: true, interval: "15" } },
    })

    const { intervalInput, checkbox } = await setup()

    expect(checkbox).toBeChecked()
    expect(intervalInput).toHaveValue(15)
  })
})
