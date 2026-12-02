import { useChats } from "@/hooks/useChats.ts"
import ChatListItem from "@/widgets/sidebar/components/chatListItem.tsx"

export default function ChatLists() {
  const { sortedChats } = useChats()

  if (sortedChats.length === 0) return

  return (
    <div className="flex flex-col gap-1">
      {sortedChats.map((chat) => (
        <ChatListItem key={chat.id} chat={chat} />
      ))}
    </div>
  )
}
