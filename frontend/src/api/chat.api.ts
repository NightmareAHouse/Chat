import { request } from "./http"
import type { ChatInterface } from "@/types/chat.type"
import type { MessageInterface } from "@/types/messages.type"

export const chatApi = {
  getChats: () => request<ChatInterface[]>("/chats"),

  createChat: (title: string) =>
    request<ChatInterface>("/chats", { method: "POST", body: { title } }),

  setFavorite: (chatId: string, isFavorite: boolean) =>
    request<{ isFavorite: boolean }>(`/chats/${chatId}/favorite`, {
      method: "PATCH",
      body: { isFavorite },
    }),

  sendMessage: (chatId: string, content: string) =>
    request<MessageInterface>(`/chats/${chatId}/messages`, {
      method: "POST",
      body: { content },
    }),

  markAsRead: (chatId: string) =>
    request<{ lastReadMessageId: number }>(`/chats/${chatId}/read`, {
      method: "PATCH",
    }),
}
