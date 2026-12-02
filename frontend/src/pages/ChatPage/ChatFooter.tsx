import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea.tsx"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { CircleAlert, SendHorizontal } from "lucide-react"
import type { SendMessageResult } from "@/types/messages.type.ts"

type ChatBottomProps = {
  sendMessageHook: (content: string) => Promise<SendMessageResult | undefined>
  isSending: boolean
  draftMessage: string
  setDraftMessage: (content: string) => void
}

export default function ChatFooter({
  sendMessageHook,
  isSending = false,
  draftMessage,
  setDraftMessage,
}: ChatBottomProps) {
  const [message, setMessage] = useState(draftMessage)
  const [error, setError] = useState<string | null>(null)

  const onChange = (context: string) => {
    setDraftMessage(context)
    setMessage(context)
  }

  const sendMessage = async () => {
    const content = message.trim()

    if (!content || isSending) return

    const originalMessage = message

    setError(null)
    setDraftMessage("")
    setMessage("")

    try {
      const result = await sendMessageHook(content)

      if (!result?.success) {
        setMessage(originalMessage)
        setError(result?.error ?? "Failed to send message")
      }
    } catch (error) {
      setMessage(originalMessage)
      setError(
        error instanceof Error ? error.message : "Failed to send message"
      )
    }
  }

  return (
    <form
      className="flex shrink-0 flex-col gap-2 px-6 py-4"
      onSubmit={(e) => {
        e.preventDefault()
        void sendMessage()
      }}
    >
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 text-sm text-destructive"
        >
          <CircleAlert className="size-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="flex items-center gap-3">
        <Textarea
          name="inputTextarea"
          className={cn(
            "box-border max-h-34 min-h-12 w-full flex-1",
            "scrollbar-hidden resize-none scroll-pb-2 overflow-y-auto",
            "rounded-[12px] border border-input bg-background py-2",
            "focus-visible:ring-0"
          )}
          placeholder="Write a message..."
          aria-label="Message"
          disabled={isSending}
          value={message}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            const { key, shiftKey, nativeEvent } = e

            if (key !== "Enter" || shiftKey || nativeEvent.isComposing) return

            e.preventDefault()
            sendMessage()
          }}
        />
        <Button
          type="submit"
          disabled={isSending || !message.trim()}
          aria-label="Send message"
          variant="default"
          size="lg"
          className="self-end rounded-full"
        >
          <SendHorizontal />
        </Button>
      </div>
    </form>
  )
}
