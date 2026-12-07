import type { UserInterface } from "@/types/user.type"

export interface SessionInterface {
  token: string
  userId: number
  createdAt: string
  expiresAt: string
}

export interface SessionResponse {
  token: string
  user: UserInterface
}
