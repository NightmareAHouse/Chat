import { Tabs, TabsContent, TabsTrigger, TabsList } from "@/components/ui/tabs"
import { useChats } from "@/hooks/useChats"
import ChatListItem from "@/features/sidebar/ChatListItem"
import { MessagesSquare, Star } from "lucide-react"
import { StateView } from "@/components/StateView"

export default function ChatList() {
  const { sortedOthersChats, sortedFavoritesChats } = useChats()

  if (!sortedOthersChats.length && !sortedFavoritesChats.length)
    return (
      <StateView
        icon={MessagesSquare}
        title="No chats yet"
        description="Create your first chat."
      />
    )

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="favorites">Favorites</TabsTrigger>
      </TabsList>

      <div className="flex flex-col gap-1">
        <TabsContent value="all">
          {sortedFavoritesChats.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}

          {sortedOthersChats.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </TabsContent>

        <TabsContent value="favorites">
          {sortedFavoritesChats.length ? (
            sortedFavoritesChats.map((chat) => (
              <ChatListItem key={chat.id} chat={chat} />
            ))
          ) : (
            <StateView
              icon={Star}
              title="No favorite chats"
              description="Add a chat to your favorites."
            />
          )}
        </TabsContent>
      </div>
    </Tabs>
  )
}
