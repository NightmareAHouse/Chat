# React + TypeScript + Vite

## Tailwind CSS and shadcn/ui

Tailwind CSS v4 is connected through the Vite plugin. The global stylesheet
contains the shadcn theme, animation utilities, and a class-based dark
variant. Add `dark` to the `<html>` element to enable the dark theme.

Add components from the frontend directory:

```sh
npx shadcn@latest add card
```

Generated components live in `src/components/ui`. Import them through the `@/`
alias, for example `@/components/ui/button`. Shared class helpers are available
from `@/lib/utils`. Button variants are exported from
`@/components/ui/button-variants` to keep component modules compatible with
Fast Refresh.

The Vite demo is isolated under `.vite-starter`. Replace that demo wrapper when
building application screens so its legacy styles do not affect new components.

```sh
npm run dev
npm run lint
npm run build
```

## Formatting

Run `npm run format` to format project files, or `npm run format:check` to check
formatting without changing files. Prettier uses double quotes, no semicolons,
and LF line endings.

The Tailwind plugin sorts classes in JSX and `cn()` / `cva()` calls, using
`src/index.css` as the Tailwind stylesheet so custom theme utilities are included.

## Typography

Import `Typography` from `@/components/ui/typography`. Its `as` prop selects the
HTML element: `default` (the default) and `p` render a paragraph; `h1`–`h6`,
`span`, `label`, `small`, and `blockquote` render their corresponding elements;
`inline` renders a `span`. Headings use Raleway; other variants use Manrope.

The independent `size` prop accepts `default`, `xs`, `sm`, `base`, `lg`, `xl`,
`2xl`, `3xl`, `4xl`, `5xl`, `6xl`, `7xl`, `8xl`, and `9xl`. Its default value,
`default`, preserves the size defined by `as`; other values apply the matching
Tailwind `text-*` size without changing the HTML element or font family.

The `color` prop accepts `default` (the default, `text-foreground`), `muted`,
`primary`, `secondary`, `accent`, `destructive`, `inverse`
(`text-primary-foreground`), and `inherit`. Semantic colors follow the theme.

Use `bold` to override the font weight: `extralight`, `light`, `normal`, `medium`,
`semibold`, `bold`, or `extrabold` correspond to weights 200 through 800.
Without an override, `h1`–`h4` use `semibold`, `h5`–`h6` and `label` use `medium`,
and other variants use `normal`.

Native props and `ref` are typed for the selected element, including `htmlFor`
on labels. Use `className` to override styles, including an explicit `size`.

```tsx
import { Typography } from "@/components/ui/typography"

function TypographyExamples() {
  return (
    <>
      <Typography as="h1" size="3xl">
        Your conversations
      </Typography>
      <Typography color="muted" bold="light">
        Select a conversation to get started.
      </Typography>
      <Typography as="label" htmlFor="message" bold="semibold">
        Message
      </Typography>
    </>
  )
}
```

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x"
import reactDom from "eslint-plugin-react-dom"

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
