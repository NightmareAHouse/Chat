import { Card } from "@/components/ui/card"
import { Typography } from "@/components/ui/typography"

type MessageBubbleProps = {
  text: string
  userMessage?: boolean
}

export default function MessageBubble({
  text,
  userMessage = false,
}: MessageBubbleProps) {
  return (
    <div className={`flex flex-col gap-1 ${userMessage && "items-end"}`}>
      {!userMessage && (
        <Typography as="default" color="muted" size="sm">
          Бот
        </Typography>
      )}

      <Card
        className={`w-fit max-w-[80%] min-w-0 gap-0 rounded-[16px] px-2 py-1 ${userMessage && "bg-primary"}`}
      >
        <Typography
          as="p"
          color="default"
          className={`wrap-anywhere whitespace-pre-wrap ${userMessage && "text-white"}`}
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
