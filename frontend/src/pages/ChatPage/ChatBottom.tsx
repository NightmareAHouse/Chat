import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea.tsx"
import { useState } from "react"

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
        className="field-sizing-content max-h-40 min-h-12 w-full flex-1 resize-none overflow-y-auto rounded-[12px] border border-solid border-input bg-red-300"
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
        className="h-full"
      >
        Send
      </Button>
    </form>
  )
}
