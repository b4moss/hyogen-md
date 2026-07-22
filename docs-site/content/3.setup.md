---
title: Setup
description: Entry points and first rendering steps for @b4moss/hyogen-md.
---

# Setup

Install the package first if you have not already — see [Quick install](/install).

The package ships two entry points:

| Entry | Use case |
|-------|----------|
| `@b4moss/hyogen-md` | Node — SSR, SSG, and server rendering (`renderServer`, `build`, loaders) |
| `@b4moss/hyogen-md/client` | Browser — client-side rendering (`renderClient`) |

## Server (SSR / SSG)

Use `renderServer` when you run on Node. A default file-system loader is used when you omit `options.loader`.

```ts
import { renderServer } from '@b4moss/hyogen-md'

const { markdown, warnings } = await renderServer(
  '# Hello {{ name }}',
  { name: 'world' },
)

console.log(markdown)
// # Hello world
```

Render a file by path:

```ts
const result = await renderServer({ path: './pages/index.md' }, {
  title: 'My site',
})
```

Pass secrets only through `serverContext` — they are merged into the render context on the server but must never be sent to the client bundle:

```ts
await renderServer('./page.md', { title: 'Public' }, {
  serverContext: { apiKey: process.env.API_KEY },
})
```

## Client

Use `renderClient` in the browser. You **must** provide a `loader` that returns source text for each path. The library does not fetch files on its own in the browser.

```ts
import { renderClient } from '@b4moss/hyogen-md/client'

const files: Record<string, string> = {
  'index.md': '# Hello {{ name }}',
}

const loader = async (path: string) => {
  const source = files[path]
  if (!source) throw new Error(`missing: ${path}`)
  return source
}

const { markdown } = await renderClient(
  { path: 'index.md' },
  { name: 'world' },
  { loader },
)
```

## Batch SSG

Render many files at once with `build`:

```ts
import { build } from '@b4moss/hyogen-md'

const { files, warnings } = await build({
  input: './src/**/*.md',
  outDir: './out',
  context: { siteName: 'Demo' },
})
```

## Next steps

- [API reference](/api) — `renderServer`, `renderClient`, `build`, loaders, diagnostics
- [Template syntax](/syntax) — `{{ }}`, `@hg` blocks, includes, components
- [Playground](/playground) — try templates in the browser
