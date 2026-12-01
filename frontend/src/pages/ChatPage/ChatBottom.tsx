import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea.tsx"
import { useState } from "react"
import { cn } from "cn"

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
          "rounded-[12px] border border-input bg-red-300 py-2",
          "focus-visible:ring-0"
        )}
        placeholder="Write a message..."
        aria-label="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            sendMessage()
          }
        }}
      />

      <Button
        type="submit"
        disabled={!message.trim()}
        aria-label="Send message"
        variant="default"
        size="lg"
        className="h-12"
      >
        Send
      </Button>
    </form>
  )
}
