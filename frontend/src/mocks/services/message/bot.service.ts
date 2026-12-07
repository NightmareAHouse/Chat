import { BOT_USER_ID } from "@/constants/user.constants"
import { getDatabase } from "@/mocks/db/database.mock"
import { subscribe } from "@/mocks/services/events.service"
import { addMessage } from "@/mocks/services/message/message.service"
import { useBotStore } from "@/store/bot.store"

type BotInterval = {
  id: ReturnType<typeof setInterval>
  seconds: number
}

const replies = [
  "Hello! How are you?",
  "That's interesting!",
  "Tell me more.",
  "I see what you mean.",
  "Sounds good!",
  "Could you explain that?",
]

const intervals = new Map<string, BotInterval>()
const replyTimeouts = new Set<ReturnType<typeof setTimeout>>()

let stopCurrentBot: (() => void) | null = null

const getRandomReply = () => replies[Math.floor(Math.random() * replies.length)]

const stopInterval = (chatId: string) => {
  const current = intervals.get(chatId)

  if (!current) return

  clearInterval(current.id)
  intervals.delete(chatId)
}

const sendBotMessage = (ownerId: number, chatId: string) => {
  const message = addMessage(chatId, ownerId, BOT_USER_ID, getRandomReply())

  if (!message) stopInterval(chatId)
}

const syncIntervals = (ownerId: number) => {
  const { settings } = useBotStore.getState()

  const chatIds = getDatabase()
    .chats.filter((chat) => chat.ownerId === ownerId)
    .map((chat) => chat.id)

  for (const chatId of chatIds) {
    const config = settings[chatId]
    const seconds = Number(config?.interval)
    const isEnabled =
      config?.autoWrite && Number.isFinite(seconds) && seconds >= 1

    if (!isEnabled) {
      stopInterval(chatId)
      continue
    }

    if (intervals.get(chatId)?.seconds === seconds) continue

    stopInterval(chatId)

    intervals.set(chatId, {
      id: setInterval(() => sendBotMessage(ownerId, chatId), seconds * 1000),
      seconds,
    })
  }
}

export const startMessageBot = (ownerId: number) => {
  stopMessageBot()

  const unsubscribeEvents = subscribe(ownerId, (event) => {
    if (event.message.userId === BOT_USER_ID) return

    const delay = 1000 + Math.random() * 1000

    const timeout = setTimeout(() => {
      replyTimeouts.delete(timeout)
      sendBotMessage(ownerId, event.chatId)
    }, delay)

    replyTimeouts.add(timeout)
  })

  const unsubscribeSettings = useBotStore.subscribe((state, prevState) => {
    if (state.settings !== prevState.settings) syncIntervals(ownerId)
  })

  syncIntervals(ownerId)

  stopCurrentBot = () => {
    unsubscribeEvents()
    unsubscribeSettings()

    for (const chatId of intervals.keys()) stopInterval(chatId)

    replyTimeouts.forEach(clearTimeout)
    replyTimeouts.clear()
  }
}

export const stopMessageBot = () => {
  stopCurrentBot?.()
  stopCurrentBot = null
}

import.meta.hot?.dispose(stopMessageBot)
