# ドキュメントサイト強化（docs-site-enhance）

[v0.10.0-docs.8](./docs-site.md) 完了後の **UX・見た目・情報設計** の改善。  
ライブラリ本体（`@b4moss/hyogen-md`）の SemVer は上げない（docs トラック継続）。  
発端: [note.md](./note.md) の「ドキュメントサイト」節。

**前提:** docs.8 の完成判定は満たしている。本書はその上に載せる追加仕様である。

---

## ゴール

- ドキュメントサイトを **フルードレイアウト + サイドバー型ナビ** に再構成し、長文ページ（API / 構文）の回遊性を上げる
- トップページで **製品の第一印象**（masthead・代表的な構文サンプル）を伝える
- 構文ページで **入力例と出力例を併記**し、Playground を開かなくても理解できるようにする
- Playground の **ダークモード視認性** を、サイト本体と同等の品質に揃える
- ユーザー向け表記を **`hyogen.md` に統一**する（技術識別子は例外）

## 非ゴール

- ライブラリ新機能の追加（v0.11.0 以降の API 拡張）
- `dev-docs/specs/` の機械的 mirror
- npm パッケージへのサイト同梱
- Playground の機能追加（仮想 FS・診断・ペイン可変など docs.6 相当のパリティ変更）
- **SyntaxHighlight パッケージ化**（Shiki 連携・VSCode 拡張等）— 別トラック。本仕様では docs サイト内の静的表示に限定する

---

## 表記の統一

利用者向け UI・コンテンツに適用する。変更しないものも明示する。

| 文脈 | 表記 | 例 |
|------|------|-----|
| 製品名（UI・説明文・タイトル） | **`hyogen.md`** | ヘッダーロゴ、ページ見出し、構文説明 |
| 日本語製品名 | **表現.md** | 日本語ページの説明（必要時） |
| npm パッケージ | **`@b4moss/hyogen-md`** | install 手順、import 文 |
| Git リポジトリ / ホスト名 | **`hyogen-md`** | `github.com/b4m-oss/hyogen-md`、`hyogen-md.netlify.app` |
| ファイル名・パス・localStorage キー等 | **`hyogen-md`** | `hyogen-md-theme`、`hyogen-md-masthead.png` |
| リポジトリ内ディレクトリ | **`docs-site/`** 等、既存パスを維持 | 変更不要 |

**判定:** ユーザーが「製品を指している」と読める箇所は `hyogen.md`。パッケージ名・URL・識別子として誤解を避ける箇所のみ `hyogen-md` を許容する。

---

## レイアウト・ナビゲーション

### フルードデザイン

- 現行の `max-width: 960px` 単一カラム中心レイアウトをやめ、**ビューポート幅に応じて伸縮**する
- 本文カラムには読みやすさのため **合理的な max-width**（目安 720〜800px）を維持してよい
- モバイルではサイドバーを折りたたみ（ドロワーまたはハンバーガー）とする

### サイドバー型ナビ

メインコンテンツのナビゲーションは **左サイドバー** に集約する。ヘッダー横並びの全リンク列挙は廃止する。

| ラベル（EN） | ラベル（JA） | ルート（EN） | 備考 |
|--------------|--------------|--------------|------|
| Overview | 概要 | `/` | トップ |
| Quick install | クイックインストール | `/install` | 現行 `install.md` のインストール節 |
| Setup | セットアップ | `/install#setup` または `/setup` | 初回レンダリング手順。単独ページに分割する場合は実装時にルート確定 |
| API | API | `/api` | 子ページはサイドバーでツリー表示 |
| Template syntax | テンプレート構文 | `/syntax` | 子ページはサイドバーでツリー表示 |
| Playground | Playground | `/playground` | 言語非依存ルート（現行維持） |
| Changelog | 変更履歴 | `/changelog` | |

サイドバーは **現在ページのハイライト** と、API / Syntax の **階層一覧** を示す。Nuxt Content のディレクトリ構造（`content/api/*`, `content/syntax/*`）から生成する方針とする。

### ヘッダー

| 位置 | 内容 |
|------|------|
| 左 | テキストロゴ **`hyogen.md`**（トップへリンク） |
| 右 | **npm** アイコン（`https://www.npmjs.com/package/@b4moss/hyogen-md`）、**GitHub** アイコン（`https://github.com/b4m-oss/hyogen-md`）、**設定（歯車）** |

フッターの npm / GitHub テキストリンクは残してよいが、ヘッダーが主導線とする。

---

## 設定メニュー（歯車ドロップダウン）

現行のピル型 `LanguageSwitcher` + `ThemeToggle` を、ヘッダー右の **歯車アイコン → ドロップダウン** に統合する。

### 言語

- ドロップダウン内に **Select 型** の言語選択（EN / JA）
- 現行の `useDocsLocale` / `/ja` ルート方針を維持

### テーマ

- 同一ドロップダウン内に **Select 型** のテーマ選択: `Light` / `Dark` / `System`
- 各項目にアイコンを付与: 太陽 / 月 / PC（モニター）
- **ラベル文字列は維持**（アイコン + テキスト）。フォントサイズはやや小さくしてよい
- 永続化・`prefers-color-scheme` 追従は現行 `useSiteTheme` の挙動を維持

### アクセシビリティ

- ボタンに `aria-expanded`、メニューに適切な `role` / フォーカストラップまたは外側クリックで閉じる
- キーボードで開閉・選択可能

---

## トップページ（Overview）

### Masthead 画像

- `user-docs/hyogen-md-masthead.png` をサイトアセットとして配置（`docs-site/public/` 等）
- トップページ FV に表示。README と同系のビジュアルアイデンティティとする
- リモート URL 直リンクのみに依存しない（ビルド成果物に含める）

### 構文サンプル（ヒーロー付近）

- FV またはその直下に、**代表的なテンプレート断片を 2〜4 個** 掲載する
- 網羅は不要。**わかりやすさ優先**（例: `{{ }}` 展開、`@hg` ブロック、`include` のいずれか）
- 各サンプルは **入力（シンタックスハイライト）+ 出力** の静的表示（後述コンポーネントを流用可）
- Playground への導線を併記してよい

---

## 構文ページ — 入力と出力の併記

### 要件

- テンプレート構文の説明ページでは、コード例に **レンダリング結果（出力例）** を併記する
- **シンタックスハイライト** を入力側に適用する（Markdown / hyogen 向け。Playground 同等の CM6 は不要）
- **編集可能（editable）にしない** — Playground との役割分担を明確にする

### 実装方針（推奨）

- Nuxt Content 用の **カスタムコンポーネント**（例: `DocsCodeExample`）を用意
  - props: テンプレート文字列、任意の context、期待出力（文字列）、言語ラベル
  - ビルド時または SSR 時に `renderServer` で出力を生成してもよい。静的に出力文字列を書いてもよい（メンテコストと相談）
- 全構文ページへの一括適用は段階的でよいが、**新規・改修ページから本コンポーネントを正**とする
- ハイライトは Nuxt Content / Shiki 等の **静的ハイライト** で足りる（Playground 用 `hyogenMarkdown` CM6 拡張の docs への移植は必須としない）

### 優先して出力例を付けるページ（目安）

- `expressions`, `hg-blocks`, `includes`, `control-flow`（英日）

---

## Playground — ダークモード視認性

サイト全体の `data-theme` 共有は docs.6 で実装済み。以下は **Playground 内スタイルがライト前提のまま残っている** 箇所の修正。

### 修正対象

| 箇所 | 現状の問題 | 方針 |
|------|------------|------|
| ファイラー `out` 領域 | 背景 `#d8e0e6` 固定でダーク時に明るすぎる | CSS 変数化し `data-theme='dark'` で暗色トークンに切替 |
| ファイラー全体 | `color-mix(..., white)` でライト寄り | ダーク時は `black` またはトークンのみで mix |
| エディタ行番号ガター | CodeMirror デフォルトがライト背景 | `EditorView.theme` で gutter / lineNumbers をテーマ連動 |
| エディタ syntax highlight | `defaultHighlightStyle` がライト向け | ダーク時は dark 向け highlight style（またはテーマ対応スタイル）を適用 |
| `@hg` / `{{ }}` 装飾色 | `#c45c5c`, `#0b6e4f` 固定 | CSS 変数または `data-theme` 別の色定義 |
| プレビュー highlight.js | `#0a5f8c`, `#6b3d7a` 等がライト向け | `html[data-theme='dark']` 向けオーバーライド |

### 完成基準（Playground テーマ）

- `light` / `dark` / `system`（OS ダーク）のいずれでも、ファイラー・エディタ・プレビューの **コントラストが読み取れる**
- ライトモードの現行見た目を **大きく崩さない**（回帰確認）

---

## 実装フェーズ（推奨順）

版番号は作業の区切り。同一 PR でまとめてよい。

| フェーズ | 内容 | 優先度 |
|----------|------|--------|
| **enhance.1** | Playground ダークモード修正（上表） | 高 — 実バグに近い |
| **enhance.2** | 表記統一（`hyogen.md`）— UI・コンテンツ・メタタイトル | 高 |
| **enhance.3** | `DocsCodeExample`（または同等）+ 構文ページへの出力例追加（段階的） | 中 |
| **enhance.4** | 設定メニュー（歯車ドロップダウン）+ ヘッダー npm/GitHub アイコン | 中 |
| **enhance.5** | トップページ masthead + ヒーローサンプル | 中 |
| **enhance.6** | フルードレイアウト + サイドバーナビ（API/Syntax ツリー含む） | 中〜大 |

`enhance.1`〜`2` は `enhance.6` と独立して先行可能。`enhance.6` はレイアウトコンポーネントの全面差し替えになるため、最後または専用 PR とする。

---

## 完成判定

- [ ] Playground のダークモードで、out 背景・行番号ガター・syntax highlight・プレビュー hljs が読み取れる
- [ ] ユーザー向け表示の製品名が `hyogen.md` に統一されている（npm/Git/パス識別子は例外どおり）
- [ ] ヘッダー左に `hyogen.md` ロゴ、右に npm / GitHub アイコンと設定ドロップダウンがある
- [ ] 設定ドロップダウンから言語（Select）とテーマ Light/Dark/System（Select、アイコン付き）を選べる
- [ ] トップページに masthead 画像と代表的構文サンプル（静的・ハイライト + 出力）がある
- [ ] 主要構文ページに出力例が併記されている（最低: expressions, hg-blocks, includes, control-flow の英日）
- [ ] ドキュメントページがサイドバー型ナビ + フルードレイアウトになっている
- [ ] ライブラリ `app/package.json` の version は **0.10.0 のまま**（docs のみ）
- [ ] `make build-docs`（または CI 相当）が通る

---

## 参照

- 現行サイト仕様（完了）: [docs-site.md](./docs-site.md)
- 発端メモ: [note.md](./note.md)
- Playground UI 詳細: [playground.md](./playground.md)
- ロードマップ: [roadmap.md](./roadmap.md)

---

以上
