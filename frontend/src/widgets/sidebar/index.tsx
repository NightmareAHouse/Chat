import SidebarHeader from "@/widgets/sidebar/components/sidebarHeader.tsx"
import ChatLists from "@/widgets/sidebar/components/chatLists.tsx"

export default function Sidebar() {
  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      <SidebarHeader />

      <ChatLists />
    </div>
  )
}
