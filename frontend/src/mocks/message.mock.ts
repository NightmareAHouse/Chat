import type { MessageInterface } from "@/types/messages.type"
import { BOT_USER_ID } from "@/constants/user.constants"

const contents = [
  "Hi! How are you?",
  "I'm great, and you?",
  "Can you help me with one question?",
  "Sure! Tell me more.",
  "I'm working on a new project right now.",
  "Sounds interesting!",
  "Okay 👍",
  "Thanks for the help!",
  "Yes",
  "No",
  "Let's discuss it a bit later.",
  "This is a fairly long message to check that text wraps correctly inside the Message component on different screen sizes.",
  "First line.\nSecond line.\nThird line.",
  "VeryLongWordWithoutSpaces".repeat(10),
  "🚀 🎉 🔥",
]

const BASE_DATE = new Date("2026-12-01T10:00:00Z").getTime()

export function generateMessages(
  count: number,
  userId: number
): MessageInterface[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    userId: Math.random() > 0.5 ? userId : BOT_USER_ID,
    content: contents[index % contents.length]!,
    createdAt: new Date(BASE_DATE + index * 60_000).toISOString(),
  }))
}
