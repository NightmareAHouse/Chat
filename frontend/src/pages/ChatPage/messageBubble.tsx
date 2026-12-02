import { Card } from "@/components/ui/card"
import { Typography } from "@/components/ui/typography"
import { cn } from "cn"
import { memo } from "react"

type MessageBubbleProps = {
  text: string
  createdAt: string
  userMessage?: boolean
  isPending?: boolean
}

function MessageBubble({
  text,
  createdAt,
  userMessage = false,
  isPending = false,
}: MessageBubbleProps) {
  const timeCreateMessage = new Date(createdAt).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div
      className={cn(
        "flex w-full min-w-0 gap-2 direction-reverse",
        userMessage ? "flex-row-reverse" : "justify-start"
      )}
    >
      <Card
        className={cn(
          "w-fit max-w-[80%] min-w-0 gap-0 rounded-2xl p-2",
          isPending && "bg-primary/40!",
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

      <Typography
        as="default"
        color="muted"
        size="sm"
        className="content-center"
      >
        {timeCreateMessage}
      </Typography>
    </div>
  )
}

export default memo(MessageBubble)
