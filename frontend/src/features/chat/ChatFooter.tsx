import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { CircleAlert, SendHorizontal } from "lucide-react"
import type { SendMessageResult } from "@/types/messages.type"
import { cn } from "cn"
import { useDraftMessage } from "@/hooks/useDraftMessage"

type ChatFooterProps = {
  onSend: (content: string) => Promise<SendMessageResult | undefined>
  isSending: boolean
  chatId?: string
}

export default function ChatFooter({
  chatId,
  onSend,
  isSending,
}: ChatFooterProps) {
  const { draftMessage, setDraftMessage } = useDraftMessage(chatId)
  const [error, setError] = useState<string | null>(null)

  const canSend = !isSending && draftMessage.trim() !== ""

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!canSend) return

    const content = draftMessage

    setError(null)
    setDraftMessage("")

    const result = await onSend(content)

    if (result && !result.success) {
      setDraftMessage(content)
      setError(result.error)
    }
  }

  return (
    <form
      className="flex shrink-0 flex-col gap-2 px-6 py-4"
      onSubmit={handleSubmit}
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
          value={draftMessage}
          onChange={(e) => setDraftMessage(e.target.value)}
          onKeyDown={(e) => {
            const { key, shiftKey, nativeEvent } = e

            if (key !== "Enter" || shiftKey || nativeEvent.isComposing) return

            e.preventDefault()
            e.currentTarget.form?.requestSubmit()
          }}
        />
        <Button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          size="lg"
          className="self-end rounded-full"
        >
          <SendHorizontal />
        </Button>
      </div>
    </form>
  )
}
