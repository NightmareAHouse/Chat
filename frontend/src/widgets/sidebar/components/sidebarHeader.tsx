import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { PlusIcon } from "lucide-react"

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

      <Button className="flex h-10 p-2 text-white">
        <PlusIcon className="size-5" />

        <Typography className="text-white">Add Chat</Typography>
      </Button>
    </div>
  )
}
