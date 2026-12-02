import { useCallback, useSyncExternalStore } from "react"

const BREAKPOINTS = {
  sm: 40,
  md: 48,
  lg: 64,
} as const

type Breakpoint = keyof typeof BREAKPOINTS
type Direction = "up" | "down"

const getServerSnapshot = () => false

export function useBreakpoint(
  breakpoint: Breakpoint,
  direction: Direction = "up"
) {
  const width = BREAKPOINTS[breakpoint]
  const operator = direction === "up" ? ">=" : "<"
  const query = `(width ${operator} ${width}rem)`

  const subscribe = useCallback(
    (onChange: () => void) => {
      const mediaQuery = window.matchMedia(query)

      mediaQuery.addEventListener("change", onChange)

      return () => {
        mediaQuery.removeEventListener("change", onChange)
      }
    },
    [query]
  )

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query]
  )

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
