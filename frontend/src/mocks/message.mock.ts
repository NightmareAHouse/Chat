import type { MessageInterface } from "@/types/messages.type"

const contents = [
  "Привет! Как дела?",
  "Всё отлично, а у тебя?",
  "Можешь помочь мне с одним вопросом?",
  "Конечно! Рассказывай подробнее.",
  "Я сейчас работаю над новым проектом.",
  "Звучит интересно!",
  "Хорошо 👍",
  "Спасибо за помощь!",
  "Да",
  "Нет",
  "Давай обсудим это немного позже.",
  "Это достаточно длинное сообщение, которое необходимо для проверки корректного переноса текста внутри компонента Message при различных размерах экрана.",
  "Первая строка.\nВторая строка.\nТретья строка.",
  "VeryLongWordWithoutSpaces".repeat(10),
  "🚀 🎉 🔥",
]

const BASE_DATE = new Date("2026-12-01T10:00:00Z").getTime()

export function generateMessages(count: number): MessageInterface[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    content: contents[index % contents.length]!,
    role: index % 3 === 0 ? "user" : "sender",
    createdAt: new Date(BASE_DATE + index * 60_000).toISOString(),
  }))
}
