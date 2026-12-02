import { Card } from "@/components/ui/card"
import { Typography } from "@/components/ui/typography"
import { cn } from "cn"
import { memo } from "react"

type MessageBubbleProps = {
  text: string
  userMessage?: boolean
}

function MessageBubble({ text, userMessage = false }: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-1",
        userMessage ? "items-end" : "items-start"
      )}
    >
      <Card
        className={cn(
          "w-fit max-w-[80%] min-w-0 gap-0 rounded-2xl p-2",
          userMessage && "bg-primary"
        )}
      >
        <Typography
          as="p"
          color="default"
          className={cn(
            "m-0 wrap-anywhere whitespace-pre-wrap",
            userMessage && "text-primary-foreground"
          )}
        >
          {text}
        </Typography>
      </Card>

      <Typography as="default" color="muted" size="sm">
        09:30
      </Typography>
    </div>
  )
}

export default memo(MessageBubble)
