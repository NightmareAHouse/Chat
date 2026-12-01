import { cva, type VariantProps } from "class-variance-authority"

export const typographyElements = {
  default: "p",
  p: "p",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  inline: "span",
  span: "span",
  label: "label",
  small: "small",
  blockquote: "blockquote",
} as const

export const typographyStyle = cva("m-0 font-sans wrap-anywhere", {
  variants: {
    as: {
      default: "text-base leading-[1.75] text-pretty",
      p: "text-base leading-[1.75] text-pretty",
      h1: "font-heading text-[1.75rem] leading-[1.3] tracking-tight text-balance",
      h2: "font-heading text-xl leading-[1.4] tracking-tight text-balance",
      h3: "font-heading text-lg leading-[1.45] text-balance",
      h4: "font-heading text-base leading-normal text-balance",
      h5: "font-heading text-sm leading-normal text-balance",
      h6: "font-heading text-[0.8125rem] leading-normal tracking-[0.08em] text-balance uppercase",
      inline: "",
      span: "",
      label: "text-sm leading-normal",
      small: "text-sm leading-normal",
      blockquote:
        "border-l-2 border-border pl-4 text-base leading-[1.75] text-pretty italic",
    },
    size: {
      default: "",
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "4xl": "text-4xl",
      "5xl": "text-5xl",
      "6xl": "text-6xl",
      "7xl": "text-7xl",
      "8xl": "text-8xl",
      "9xl": "text-9xl",
    },
    color: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-primary",
      secondary: "text-secondary-foreground",
      accent: "text-accent-foreground",
      destructive: "text-destructive",
      inverse: "text-primary-foreground",
      inherit: "text-inherit",
    },
    bold: {
      extralight: "font-extralight",
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      extrabold: "font-extrabold",
    },
  },
  defaultVariants: {
    as: "default",
    size: "default",
    color: "default",
    bold: "normal",
  },
})

export type TypographyAs = keyof typeof typographyElements
export type TypographySize = NonNullable<
  VariantProps<typeof typographyStyle>["size"]
>
export type TypographyColor = NonNullable<
  VariantProps<typeof typographyStyle>["color"]
>
export type TypographyWeight = NonNullable<
  VariantProps<typeof typographyStyle>["bold"]
>

export const typographyDefaultWeights = {
  default: "normal",
  p: "normal",
  h1: "semibold",
  h2: "semibold",
  h3: "semibold",
  h4: "semibold",
  h5: "medium",
  h6: "medium",
  inline: "normal",
  span: "normal",
  label: "medium",
  small: "normal",
  blockquote: "normal",
} as const satisfies Record<TypographyAs, TypographyWeight>
