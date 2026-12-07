import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { EllipsisVertical } from "lucide-react"
import { Typography } from "@/components/ui/typography"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { DEFAULT_BOT_SETTINGS, useBotStore } from "@/store/bot.store"

type BotSettingsPopoverProps = {
  chatId: string
}

export default function BotSettingsPopover({
  chatId,
}: BotSettingsPopoverProps) {
  const { autoWrite, interval } = useBotStore(
    (state) => state.settings[chatId] ?? DEFAULT_BOT_SETTINGS
  )

  const setAutoWrite = useBotStore((state) => state.setAutoWrite)
  const setIntervalValue = useBotStore((state) => state.setIntervalValue)

  return (
    <Popover>
      <PopoverTrigger aria-label="Bot settings">
        <EllipsisVertical className="size-6 cursor-pointer rounded-full hover:bg-muted" />
      </PopoverTrigger>

      <PopoverContent className="w-75" align="end">
        <div className="flex flex-col gap-4">
          <Typography as="h3">Bot settings</Typography>

          <div className="flex items-center gap-2">
            <Checkbox
              id="auto-write"
              checked={autoWrite}
              onCheckedChange={(checked) => setAutoWrite(chatId, checked)}
            />

            <Typography as="label" size="sm" color="muted" htmlFor="auto-write">
              Enable automatic messages
            </Typography>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Typography
              as="label"
              size="sm"
              color="muted"
              htmlFor="bot-interval"
            >
              Message interval
            </Typography>

            <Input
              id="bot-interval"
              type="number"
              min={1}
              value={interval}
              disabled={!autoWrite}
              onChange={(e) =>
                setIntervalValue(
                  chatId,
                  e.target.value !== "" && Number(e.target.value) < 1
                    ? "1"
                    : e.target.value
                )
              }
              className="h-8 w-16"
            />

            <Typography as="span" size="sm" color="muted">
              sec.
            </Typography>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
