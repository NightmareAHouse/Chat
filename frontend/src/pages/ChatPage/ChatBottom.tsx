import { Button } from "@/components/ui/button"

export default function ChatBottom() {
  return (
    <div className="flex shrink-0 flex-col gap-1 px-6 py-4">
      <div className="flex h-12 items-center gap-3">
        <div className="h-full w-full rounded-[12px] border border-solid border-input bg-red-300">
          будущий инпут
        </div>

        <Button variant="default" size="lg" className="h-full">
          Отправить
        </Button>
      </div>
    </div>
  )
}
