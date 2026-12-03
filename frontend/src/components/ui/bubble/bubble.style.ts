import { cva } from "class-variance-authority"

export const bubbleStyle = cva("flex w-fit max-w-[80%] min-w-0 flex-col", {
  variants: {
    variant: {
      default:
        "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground",
      card: "*:data-[slot=bubble-content]:bg-card *:data-[slot=bubble-content]:text-card-foreground",
    },
    pending: {
      true: "opacity-60",
    },
  },
  defaultVariants: {
    variant: "default",
    pending: false,
  },
})

export const bubbleContentStyle = cva(
  "w-fit max-w-full min-w-0 overflow-hidden rounded-2xl border border-transparent p-2 text-sm leading-relaxed wrap-break-word [button]:text-left [button,a]:transition-colors [button,a]:outline-none [button,a]:focus-visible:border-ring [button,a]:focus-visible:ring-3 [button,a]:focus-visible:ring-ring/50"
)
