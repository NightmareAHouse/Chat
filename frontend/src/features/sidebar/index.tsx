import SidebarHeader from "@/features/sidebar/SidebarHeader"
import ChatList from "@/features/sidebar/ChatList"

export default function Sidebar() {
  return (
    <div className="flex h-full min-h-0 flex-col gap-5 overflow-y-auto px-4 py-5">
      <SidebarHeader />

      <ChatList />
    </div>
  )
}
