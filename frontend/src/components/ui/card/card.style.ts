import { cva, type VariantProps } from "class-variance-authority"

export const cardStyle = cva(
  "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
  {
    variants: {
      size: {
        default: "[--card-spacing:--spacing(4)]",
        sm: "[--card-spacing:--spacing(3)]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export const cardHeaderStyle = cva(
  "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)"
)

export const cardTitleStyle = cva(
  "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm"
)

export const cardDescriptionStyle = cva("text-sm text-muted-foreground")

export const cardActionStyle = cva(
  "col-start-2 row-span-2 row-start-1 self-start justify-self-end"
)

export const cardContentStyle = cva("px-(--card-spacing)")

export const cardFooterStyle = cva(
  "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)"
)

export type CardSize = NonNullable<VariantProps<typeof cardStyle>["size"]>
