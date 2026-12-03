import { eventsApi } from "@/mocks/services/events/events.api"
import { BOT_USER_ID } from "@/constants/user.constants"
import type { MessageCreatedEvent } from "@/types/event.type"
import { chatApi } from "@/services/chat.api.ts"
import { useChatStore } from "@/store/chat.store.ts"
import { useBotStore } from "@/store/bot.store.ts"

type BotTimer = {
  timer: ReturnType<typeof setInterval>
  interval: number
}

const responses = [
  "Hello! How are you?",
  "That's interesting!",
  "Tell me more.",
  "I see what you mean.",
  "Sounds good!",
  "Could you explain that?",
]

const timers = new Map<string, BotTimer>()

const stopTimer = (chatId: string): void => {
  const timer = timers.get(chatId)

  if (!timer) return

  clearInterval(timer.timer)
  timers.delete(chatId)
}

const startTimer = (chatId: string, interval: number): void => {
  stopTimer(chatId)

  if (!Number.isFinite(interval) || interval < 1) return

  let isSending = false

  const timer = setInterval(async () => {
    if (isSending) return

    isSending = true

    try {
      await sendBotMessage(chatId)
    } finally {
      isSending = false
    }
  }, interval * 1000)

  timers.set(chatId, {
    timer,
    interval,
  })
}

const syncTimers = (): void => {
  const { settings } = useBotStore.getState()
  const { chats } = useChatStore.getState()

  for (const chat of chats) {
    const config = settings[chat.id]
    const interval = Number(config?.interval)
    const currentTimer = timers.get(chat.id)

    if (!config?.autoWrite || !Number.isFinite(interval) || interval < 1) {
      stopTimer(chat.id)
      continue
    }

    if (currentTimer?.interval === interval) continue

    startTimer(chat.id, interval)
  }

  for (const chatId of timers.keys()) {
    if (!chats.some((chat) => chat.id === chatId)) {
      stopTimer(chatId)
    }
  }
}

const sendBotMessage = async (chatId: string): Promise<void> => {
  const content = responses[Math.floor(Math.random() * responses.length)]

  try {
    await chatApi.sendMessage(chatId, {
      content,
      userId: BOT_USER_ID,
    })
  } catch (error) {
    console.error("[Bot] Failed to send message:", error)
  }
}

const handleEvent = async (event: MessageCreatedEvent) => {
  if (event.type !== "message.created") return

  if (event.message.userId === BOT_USER_ID) return

  const delay = Math.floor(Math.random() * 1000) + 1000

  await new Promise<void>((resolve) => setTimeout(resolve, delay))

  await sendBotMessage(event.chatId)
}

export const botService = {
  async start(token: string, signal: AbortSignal): Promise<void> {
    if (signal.aborted) return

    const unsubscribeBot = useBotStore.subscribe((state, prevState) => {
      if (state.settings !== prevState.settings) {
        syncTimers()
      }
    })

    const unsubscribeChat = useChatStore.subscribe((state, prevState) => {
      if (state.chats !== prevState.chats) {
        syncTimers()
      }
    })

    try {
      syncTimers()

      await eventsApi.connect(token, handleEvent, signal)
    } finally {
      unsubscribeBot()
      unsubscribeChat()

      for (const chatId of timers.keys()) {
        stopTimer(chatId)
      }
    }
  },
}
