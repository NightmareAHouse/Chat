import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Typography } from "@/components/ui/typography"
import { memo } from "react"
import { cn } from "cn"

type MessageBubbleProps = {
  text: string
  createdAt: string
  isOwn?: boolean
  isPending?: boolean
}

function MessageBubble({
  text,
  createdAt,
  isOwn = false,
  isPending = false,
}: MessageBubbleProps) {
  const time = new Date(createdAt).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div
      className={cn(
        "flex w-full min-w-0 items-center justify-start gap-2",
        isOwn && "flex-row-reverse"
      )}
    >
      <Bubble variant={isOwn ? "default" : "card"} pending={isPending}>
        <BubbleContent>
          <Typography
            as="p"
            color="inherit"
            className="wrap-anywhere whitespace-pre-wrap"
          >
            {text}
          </Typography>
        </BubbleContent>
      </Bubble>

      <Typography
        as="default"
        color="muted"
        size="sm"
        className="shrink-0 content-center tabular-nums"
      >
        {time}
      </Typography>
    </div>
  )
}

export default memo(MessageBubble)
