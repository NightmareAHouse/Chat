import { cva } from "class-variance-authority"

export const messageBubbleRowStyle = cva(
  "flex w-full min-w-0 items-center gap-2",
  {
    variants: {
      userMessage: {
        true: "flex-row-reverse",
        false: "justify-start",
      },
    },
    defaultVariants: {
      userMessage: false,
    },
  }
)

export const messageBubbleTextStyle = "m-0 wrap-anywhere whitespace-pre-wrap"

export const messageBubbleTimeStyle = "shrink-0 content-center tabular-nums"
