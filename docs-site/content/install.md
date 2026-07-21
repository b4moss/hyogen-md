---
title: Quick install
description: Install @b4moss/hyogen-md and render your first template.
---

# Quick install

```bash
npm install @b4moss/hyogen-md
```

Requires **Node.js >= 20**.

## First render

The shortest path on Node (SSR / SSG) is `renderServer`. A default file-system loader is used when you omit `options.loader`.

```ts
import { renderServer } from '@b4moss/hyogen-md'

const { markdown, warnings } = await renderServer(
  '# Hello {{ name }}',
  { name: 'world' },
)

console.log(markdown)
// # Hello world
```

## Next steps

- [Setup](/setup) — entry points, client rendering, and SSG
- [API reference](/api) — `renderServer`, `renderClient`, `build`, loaders, diagnostics
- [Template syntax](/syntax) — `{{ }}`, `@hg` blocks, includes, components
- [Playground](/playground) — try templates in the browser
