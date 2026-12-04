import type { LucideIcon } from "lucide-react"
import { Typography } from "@/components/ui/typography"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type StateViewProps = {
  icon: LucideIcon
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  iconClassName?: string
}

export function StateView({
  icon: Icon,
  title,
  description,
  action,
  iconClassName,
}: StateViewProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
      <Icon className={cn("size-12 text-muted-foreground", iconClassName)} />

      <Typography as="h3" bold="bold">
        {title}
      </Typography>

      {description && (
        <Typography size="sm" color="muted">
          {description}
        </Typography>
      )}

      {action && <Button onClick={action.onClick}>{action.label}</Button>}
    </div>
  )
}
