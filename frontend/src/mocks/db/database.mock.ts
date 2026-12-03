import type { MockDatabase } from "@/mocks/db/database.type"

const STORAGE_KEY = "mock:database"

const createDatabase = (): MockDatabase => ({
  users: [],
  sessions: [],
  chats: [],
})

export const saveDatabase = (database: MockDatabase): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(database))
}

export const getDatabase = (): MockDatabase => {
  const storedDatabase = localStorage.getItem(STORAGE_KEY)

  if (storedDatabase) {
    try {
      return JSON.parse(storedDatabase) as MockDatabase
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  const database = createDatabase()

  saveDatabase(database)

  return database
}
