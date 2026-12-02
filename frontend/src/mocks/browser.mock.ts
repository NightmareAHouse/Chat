import { setupWorker } from "msw/browser"
import { handlers } from "./handlers.mock.ts"

export const worker = setupWorker(...handlers)
