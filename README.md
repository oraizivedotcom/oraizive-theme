# oraizivedotcom

The portable Oraizive design language: semantic colors, light/dark mode, rounded corners, shadows, and an optional Tailwind preset.

## Install

```bash
npm install oraizivedotcom
```

## CSS

Import once from your global stylesheet:

```css
@import "oraizivedotcom/tokens.css";
```

```css
.card {
  background: hsl(var(--card));
  color: hsl(var(--card-foreground));
  border: 1px solid hsl(var(--border));
  border-radius: var(--oraizive-radius-lg);
  box-shadow: var(--oraizive-shadow-md);
}
```

Add `dark` to the document root (or a container) to switch themes:

```html
<html class="dark">
```

## Tailwind CSS v3 preset

```ts
import oraiziveTheme from "oraizivedotcom/tailwind-preset";

export default {
  presets: [oraiziveTheme],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
};
```

Use utilities such as `bg-primary`, `text-muted-foreground`, `rounded-lg`, and `shadow-oraizive-md`.

## Publish

Create an empty `oraizive-theme` repository on GitHub, add it as this directory's `origin`, push `main`, run `npm login`, then run:

```bash
npm publish --access public
```
