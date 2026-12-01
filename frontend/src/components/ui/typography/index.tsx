import { createElement, type ComponentPropsWithRef } from "react"

import { cn } from "@/lib/utils"
import {
  typographyDefaultWeights,
  typographyElements,
  typographyStyle,
  type TypographyAs,
  type TypographyColor,
  type TypographySize,
  type TypographyWeight,
} from "./typography.style"

type TypographyOwnProps<T extends TypographyAs> = {
  as?: T
  size?: TypographySize
  color?: TypographyColor
  bold?: TypographyWeight
  className?: string
}

export type TypographyProps<T extends TypographyAs = "default"> =
  TypographyOwnProps<T> &
    Omit<
      ComponentPropsWithRef<(typeof typographyElements)[T]>,
      keyof TypographyOwnProps<T>
    >

export function Typography<T extends TypographyAs = "default">({
  as,
  size = "default",
  color = "default",
  bold,
  className,
  ...props
}: TypographyProps<T>) {
  const variant = as ?? "default"

  return createElement(typographyElements[variant], {
    ...props,
    "data-slot": "typography",
    "data-variant": variant,
    className: cn(
      typographyStyle({
        as: variant,
        size,
        color,
        bold: bold ?? typographyDefaultWeights[variant],
      }),
      className
    ),
  })
}

export type {
  TypographyAs,
  TypographyColor,
  TypographySize,
  TypographyWeight,
} from "./typography.style"
