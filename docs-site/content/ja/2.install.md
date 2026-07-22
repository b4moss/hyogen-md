---
title: クイックインストール
description: @b4moss/hyogen-md のインストールと最短の使い始め
---

# クイックインストール

```bash
npm install @b4moss/hyogen-md
```

**Node.js >= 20** が必要です。

## 最初のレンダリング

Node 上（SSR / SSG）では `renderServer` が最短です。`loader` を省略すると、ファイルシステムとリモート URL を読み込むデフォルト loader が使われます。

```ts
import { renderServer } from '@b4moss/hyogen-md'

const result = await renderServer('# Hello {{ name }}', {
  name: 'world',
})

console.log(result.markdown)
// # Hello world
```

## 次のステップ

- [セットアップ](/ja/setup) — エントリポイント、クライアント、SSG
- [API リファレンス](/ja/api) — 関数・型の詳細
- [テンプレート構文](/ja/syntax) — `@hg` ブロックや `{{ }}` の書き方
- [Playground](/playground) — ブラウザで試す
