import { Button as ButtonPrimitive } from "@base-ui/react/button"
import type { VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { buttonStyle } from "./button.style.ts"

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonStyle>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonStyle({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
