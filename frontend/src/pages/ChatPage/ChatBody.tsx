import MessageBubble from "@/pages/ChatPage/messageBubble.tsx"

export default function ChatBody() {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-end gap-3 overflow-y-auto bg-background px-6 pb-2">
      <MessageBubble text={"Привет Я девид"} />

      <MessageBubble text={"Салам Алейкум брат"} userMessage />

      <MessageBubble text={"Салам Алейкум брат"} userMessage />
    </div>
  )
}
