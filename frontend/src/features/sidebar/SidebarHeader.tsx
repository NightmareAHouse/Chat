import { Typography } from "@/components/ui/typography"
import CreateChatDialog from "@/features/sidebar/CreateChatDialog"

export default function SidebarHeader() {
  return (
    <div className="flex justify-between">
      <Typography
        as="h1"
        bold="bold"
        color="default"
        className="content-center"
      >
        Chats
      </Typography>

      <CreateChatDialog />
    </div>
  )
}
