import { create } from "zustand"
import { persist } from "zustand/middleware"

interface BotSettings {
  autoWrite: boolean
  interval: string
}

interface BotStore {
  settings: Partial<Record<string, BotSettings>>

  setAutoWrite: (chatId: string, value: boolean) => void
  setIntervalValue: (chatId: string, value: string) => void
}

export const DEFAULT_BOT_SETTINGS: BotSettings = {
  autoWrite: false,
  interval: "5",
}

export const useBotStore = create<BotStore>()(
  persist(
    (set) => ({
      settings: {},

      setAutoWrite: (chatId, value) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [chatId]: {
              ...(state.settings[chatId] ?? DEFAULT_BOT_SETTINGS),
              autoWrite: value,
            },
          },
        })),

      setIntervalValue: (chatId, value) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [chatId]: {
              ...(state.settings[chatId] ?? DEFAULT_BOT_SETTINGS),
              interval: value,
            },
          },
        })),
    }),
    {
      name: "chat:bot-settings-by-id",
    }
  )
)
