import { Typography } from "@/components/ui/typography"
import { CircleAlert, PlusIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useChatStore } from "@/store/chat.store"

export default function SidebarHeader() {
  const [chatName, setChatName] = useState("")
  const [open, setOpen] = useState(false)

  const createChat = useChatStore((state) => state.createChat)
  const isLoading = useChatStore((state) => state.isLoading)
  const error = useChatStore((state) => state.error)

  const handleCreateChat = async () => {
    const newChat = await createChat(chatName.trim())

    if (!newChat) return

    setChatName("")
    setOpen(false)
  }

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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary p-2 text-white hover:bg-primary/70">
          <PlusIcon className="size-5" />

          <Typography className="text-white">Add Chat</Typography>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader className="text-center">
            <Typography as="h2" color="default">
              Create new chat
            </Typography>
          </DialogHeader>

          <div className="flex flex-col gap-0.5">
            <Typography as="label" size="sm" color="muted" className="pl-1">
              Set name new chat:
            </Typography>

            <Input
              value={chatName}
              onChange={(e) => setChatName(e.target.value)}
              placeholder="The best chat on the earth!"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 text-sm text-destructive"
            >
              <CircleAlert className="size-4 shrink-0" />
              {error}
            </div>
          )}

          <Button
            className="cursor-pointer"
            disabled={!chatName.trim() || isLoading}
            onClick={handleCreateChat}
          >
            {isLoading ? "Creating..." : "Create a new chat!"}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
