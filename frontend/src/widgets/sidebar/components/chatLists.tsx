import { Tabs, TabsContent, TabsTrigger } from "@/components/ui/tabs"
import { useChats } from "@/hooks/useChats"
import ChatListItem from "@/widgets/sidebar/components/chatListItem"
import { TabsList } from "@/components/ui/tabs.tsx"

export default function ChatLists() {
  const { sortedChats } = useChats()
  const { favoriteChat, notFavoriteChat } = sortedChats

  if (!favoriteChat.length && !notFavoriteChat.length) return null

  return (
    <Tabs defaultValue="account" className="w-full">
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
          {favoriteChat.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </TabsContent>
      </div>
    </Tabs>
  )
}
