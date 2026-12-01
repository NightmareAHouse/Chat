import { Typography } from "@/components/ui/typography"

export default function ChatBody() {
  return (
    <div className="bg-background-active h-full min-h-0 flex-1 overflow-y-auto px-6">
      <Typography as="default" size="base" color="muted" bold="normal">
        Chat Body
      </Typography>
    </div>
  )
}
