import { Tabs, TabsContent, TabsTrigger } from "@/components/ui/tabs"
import { useChats } from "@/hooks/useChats"
import ChatListItem from "@/widgets/sidebar/components/chatListItem"
import { TabsList } from "@/components/ui/tabs"
import { MessagesSquare, Star } from "lucide-react"
import { StateView } from "@/components/stateView"

export default function ChatLists() {
  const { sortedChats } = useChats()
  const { favoriteChat, notFavoriteChat } = sortedChats

  if (!favoriteChat.length && !notFavoriteChat.length)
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
          {favoriteChat.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}

          {notFavoriteChat.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </TabsContent>

        <TabsContent value="favorites">
          {favoriteChat.length ? (
            favoriteChat.map((chat) => (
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
