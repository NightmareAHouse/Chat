import type * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type { VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { bubbleContentStyle, bubbleStyle } from "./bubble.style"

function Bubble({
  variant = "default",
  pending = false,
  className,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof bubbleStyle>) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-pending={pending}
      aria-busy={pending ?? false}
      className={cn(bubbleStyle({ variant, pending }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn(bubbleContentStyle(), className) },
      props
    ),
    render,
    state: {
      slot: "bubble-content",
    },
  })
}

export { Bubble, BubbleContent }
