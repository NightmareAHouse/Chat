import { getDatabase, saveDatabase } from "@/mocks/db/database.mock"
import type { UserInterface } from "@/types/user.type"
import type { SessionInterface, SessionResponse } from "@/types/session.type"
import { generateChats } from "@/mocks/chat.mock"

export const createSession = (): SessionResponse => {
  const database = getDatabase()

  const user: UserInterface = {
    id: Math.max(0, ...database.users.map((user) => user.id)) + 1,
    createdAt: new Date().toISOString(),
  }

  const session: SessionInterface = {
    token: crypto.randomUUID(),
    userId: user.id,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  }

  database.users.push(user)
  database.sessions.push(session)
  database.chats.push(...generateChats(user.id))

  saveDatabase(database)

  return {
    token: session.token,
    user,
  }
}

export const getSessionFromRequest = (
  request: Request
): SessionResponse | null => {
  const authorization = request.headers.get("Authorization")

  if (!authorization?.startsWith("Bearer ")) return null

  return getSession(authorization.slice(7))
}

export const getSession = (token: string): SessionResponse | null => {
  const database = getDatabase()

  const currentSession = database.sessions.find(
    (session) => session.token === token
  )

  if (!currentSession || Date.parse(currentSession.expiresAt) <= Date.now())
    return null

  const currentUser = database.users.find(
    (user) => user.id === currentSession.userId
  )

  if (!currentUser) return null

  return {
    token: currentSession.token,
    user: currentUser,
  }
}
