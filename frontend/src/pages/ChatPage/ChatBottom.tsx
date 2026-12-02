import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea.tsx"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { SendHorizontal } from "lucide-react"

export default function ChatBottom() {
  const [message, setMessage] = useState("")

  const sendMessage = () => {
    const content = message.trim()
    if (!content) return

    console.log(content)
    setMessage("")
  }

  return (
    <form className="flex shrink-0 items-center gap-3 px-6 py-4">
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
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          const { key, shiftKey, nativeEvent, preventDefault } = e

          if (key !== "Enter" || shiftKey || nativeEvent.isComposing) return

          preventDefault()
          sendMessage()
        }}
      />

      <Button
        type="submit"
        disabled={!message.trim()}
        aria-label="Send message"
        variant="default"
        size="lg"
        className="self-end rounded-full"
      >
        <SendHorizontal />
      </Button>
    </form>
  )
}
