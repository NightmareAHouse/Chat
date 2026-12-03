import type { MessageCreatedEvent } from "@/types/event.type.ts"

type EventListener = (event: MessageCreatedEvent) => void

const subscribers = new Map<number, Set<EventListener>>()

export const subscribe = (
  userId: number,
  listener: EventListener
): (() => void) => {
  let listeners = subscribers.get(userId)
  if (!listeners) {
    listeners = new Set<EventListener>()
    subscribers.set(userId, listeners)
  }

  listeners.add(listener)

  return () => {
    listeners.delete(listener)

    if (listeners.size === 0) {
      subscribers.delete(userId)
    }
  }
}

export const publish = (userId: number, event: MessageCreatedEvent): void => {
  const listeners = subscribers.get(userId)

  if (!listeners) return

  for (const listener of listeners) {
    listener(event)
  }
}
