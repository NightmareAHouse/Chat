import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Typography } from "@/components/ui/typography"
import { memo } from "react"
import {
  messageBubbleRowStyle,
  messageBubbleTextStyle,
  messageBubbleTimeStyle,
} from "./messageBubble.style"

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
    <div className={messageBubbleRowStyle({ userMessage })}>
      <Bubble variant={userMessage ? "default" : "card"} pending={isPending}>
        <BubbleContent>
          <Typography as="p" color="inherit" className={messageBubbleTextStyle}>
            {text}
          </Typography>
        </BubbleContent>
      </Bubble>

      <Typography
        as="default"
        color="muted"
        size="sm"
        className={messageBubbleTimeStyle}
      >
        {timeCreateMessage}
      </Typography>
    </div>
  )
}

export default memo(MessageBubble)
