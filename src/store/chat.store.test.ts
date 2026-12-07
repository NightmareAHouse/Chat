import { beforeEach, describe, expect, it, vi } from "vitest"
import { useChatStore } from "@/store/chat.store"
import { useSessionStore } from "@/store/session.store"
import { chatApi } from "@/api/chat.api"
import { makeChat, makeMessage } from "@/test/factories"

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

describe("chat.store", () => {
  describe("sendMessage", () => {
    it("rejects empty message without calling API", async () => {
      useChatStore.setState({ chats: [makeChat()] })

      const result = await useChatStore.getState().sendMessage("chat-1", "   ")
      expect(result).toEqual({
        success: false,
        error: "Message cannot be empty",
      })
      expect(chatApi.sendMessage).not.toHaveBeenCalled()
    })

    it("adds trimmed message to chat and clears pending on success", async () => {
      const message = makeMessage({ content: "Hi" })
      useChatStore.setState({ chats: [makeChat()] })
      vi.mocked(chatApi.sendMessage).mockResolvedValue(message)

      const result = await useChatStore
        .getState()
        .sendMessage("chat-1", "  Hello  ")

      expect(chatApi.sendMessage).toHaveBeenCalledWith("chat-1", "Hello")
      expect(result).toEqual({ success: true, message })

      const { chats, pendingMessages } = useChatStore.getState()
      expect(chats[0].messages).toEqual([message])
      expect(pendingMessages["chat-1"]).toBeUndefined()
    })

    it("returns error and clears pending when API fails", async () => {
      useChatStore.setState({ chats: [makeChat()] })
      vi.mocked(chatApi.sendMessage).mockRejectedValue(new Error("Network"))

      const result = await useChatStore
        .getState()
        .sendMessage("chat-1", "Hello")
      expect(result).toEqual({ success: false, error: "Network" })

      const { chats, pendingMessages } = useChatStore.getState()
      expect(pendingMessages["chat-1"]).toBeUndefined()
      expect(chats[0].messages).toEqual([])
    })
  })

  describe("receiveMessage", () => {
    it("does not add a message with an existing id twice", () => {
      const message = makeMessage({ id: 1, content: "Hi" })
      useChatStore.setState({ chats: [makeChat({ messages: [message] })] })

      const secondMessage = makeMessage({ id: 1, content: "Hi again" })
      useChatStore.getState().receiveMessage("chat-1", secondMessage)

      const chat = useChatStore.getState().chats[0]
      expect(chat.messages).toHaveLength(1)
      expect(chat.messages[0].content).toEqual(message.content)
    })

    it("updates lastMessage when the message is newer", () => {
      const oldMessage = makeMessage({
        id: 1,
        createdAt: "2026-12-01T10:00:00.000Z",
      })
      const newMessage = makeMessage({
        id: 2,
        createdAt: "2026-12-01T10:05:00.000Z",
      })

      useChatStore.setState({
        chats: [makeChat({ messages: [oldMessage], lastMessage: oldMessage })],
      })
      const chat = useChatStore.getState().chats[0]
      expect(chat.lastMessage).toEqual(oldMessage)
      expect(chat.updatedAt).toEqual(chat.createdAt)

      useChatStore.getState().receiveMessage("chat-1", newMessage)
      const updatedChat = useChatStore.getState().chats[0]
      expect(updatedChat.messages).toHaveLength(2)
      expect(updatedChat.lastMessage).toEqual(newMessage)
      expect(updatedChat.updatedAt).toEqual(newMessage.createdAt)
    })
  })

  describe("toggleFavorite", () => {
    it("toggles isFavorite immediately", async () => {
      useChatStore.setState({ chats: [makeChat({ isFavorite: false })] })
      vi.mocked(chatApi.setFavorite).mockResolvedValue({ isFavorite: true })

      const promise = useChatStore.getState().toggleFavorite("chat-1")
      expect(useChatStore.getState().chats[0].isFavorite).toBe(true)

      await promise
    })

    it("rolls back isFavorite when API fails", async () => {
      vi.spyOn(console, "error").mockImplementation(() => {})

      useChatStore.setState({ chats: [makeChat({ isFavorite: false })] })
      vi.mocked(chatApi.setFavorite).mockRejectedValue(new Error("Network"))

      await useChatStore.getState().toggleFavorite("chat-1")
      expect(chatApi.setFavorite).toHaveBeenCalledWith("chat-1", true)
      expect(useChatStore.getState().chats[0].isFavorite).toBe(false)
    })
  })
})
