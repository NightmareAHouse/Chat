import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Typography } from "@/components/ui/typography"
import { useChatStore } from "@/store/chat.store"
import { CircleAlert, PlusIcon } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function CreateChatDialog() {
  const navigate = useNavigate()

  const [chatName, setChatName] = useState("")
  const [open, setOpen] = useState(false)

  const createChat = useChatStore((state) => state.createChat)
  const isCreating = useChatStore((state) => state.isCreating)
  const createError = useChatStore((state) => state.createError)
  const resetCreateError = useChatStore((state) => state.resetCreateError)

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    resetCreateError()

    if (!isOpen) setChatName("")
  }

  const handleCreateChat = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const title = chatName.trim()

    if (!title || isCreating) return

    const newChat = await createChat(title)

    if (!newChat) return

    setChatName("")
    setOpen(false)
    navigate(`/chat/${newChat.id}`)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary p-2 hover:bg-primary/70">
        <PlusIcon className="size-5" />

        <Typography className="text-primary-foreground">Add Chat</Typography>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader className="text-center">
          <DialogTitle>Create new chat</DialogTitle>
        </DialogHeader>

        <form className="flex flex-col gap-4" onSubmit={handleCreateChat}>
          <div className="flex flex-col gap-0.5">
            <Typography
              as="label"
              htmlFor="chat-name"
              size="sm"
              color="muted"
              className="pl-1"
            >
              Chat name
            </Typography>

            <Input
              id="chat-name"
              autoFocus
              value={chatName}
              onChange={(e) => setChatName(e.target.value)}
              placeholder="The best chat on the earth!"
            />
          </div>

          {createError && (
            <div
              role="alert"
              className="flex items-center gap-2 text-sm text-destructive"
            >
              <CircleAlert className="size-4 shrink-0" />
              {createError}
            </div>
          )}

          <Button type="submit" disabled={!chatName.trim() || isCreating}>
            {isCreating ? "Creating..." : "Create chat"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
