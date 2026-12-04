# AGENTS.md — はこぶねっと コーポレートサイト 開発ルール

合同会社はこぶねっとの公式ホームページ（https://www.hakobu-net.jp）。
目的は **会社・サービスの紹介と問い合わせ獲得**。SEO・表示速度・アクセシビリティを最優先し、機能は最小限に保つ。

## 技術スタック

- Next.js 16（App Router / Turbopack） + React 19 + TypeScript（`strict: false`、JS ファイル混在）
- Tailwind CSS 3
- データ: お知らせ投稿は `src/data/posts.json`（静的）。DynamoDB / S3 はローカル管理画面の書き込み用、SES v2 は問い合わせメール
- デプロイ: **Vercel**（Node.js >= 20.9）

## ディレクトリ

```
src/
  app/          ルーティング（App Router）。各ページ・API ルート
  components/   UI コンポーネント
  lib/          サーバー専用ロジック（metadata.ts, posts.ts）
  data/         静的データ
  proxy.ts      /admin と書き込み API のブロック・Basic 認証（旧 middleware.ts）。公開ページには matcher で適用しない
```

## コマンド

| 用途                      | コマンド           |
| ------------------------- | ------------------ |
| 開発                      | `npm run dev`      |
| 本番ビルド                | `npm run build`    |
| 型 / Lint / 整形 まとめて | `npm run validate` |

変更後は最低限 `npm run validate && npm run build` を通すこと。

## ルール

### Next.js 16 の作法

- `params` / `searchParams` / `cookies()` / `headers()` は **Promise**。必ず `await` する。
- `middleware` は廃止名。リクエスト前処理は `src/proxy.ts`（`export function proxy`）に書く。
- `next/head` は App Router では効かない。メタ情報は `metadata` / `generateMetadata` で定義する。
- `'use client'` のページにメタ情報を付けたい場合は、同じディレクトリの `layout.tsx` で `pageMetadata()`（`src/lib/metadata.ts`）を使う。
- `webpack` 設定は追加しない（Turbopack がデフォルト。追加するとビルドが失敗する）。
- 内部リンクは `next/link` の `<Link>` を使う。

### SEO（このサイトの最重要事項）

- 新しいページには必ず `title` / `description` / `alternates.canonical` を設定する。
- canonical はルート layout に置かない（全ページに継承され、すべてトップを指してしまう）。
- 子ルートで `openGraph` を定義するとルートの `openGraph` は丸ごと上書きされる。`pageMetadata()` を使えば共通項目は補完される。
- 公開ページを追加したら `src/app/sitemap.ts` にも追加する。
- 構造化データ（JSON-LD）は既存の `@id`（`#organization`, `#website`）を参照して重複定義しない。

### データ取得・パフォーマンス（Vercel 前提）

- サーバーコンポーネントから自サイトの `/api/*` を `fetch` しない。`src/lib/posts.ts` を直接呼ぶ（関数呼び出しが二重になり、ビルド時に本番 URL を叩いてしまうため）。
- 投稿は `src/data/posts.json` の静的データなので、表示ページはビルド時に完全静的生成する（`revalidate` 不要）。投稿の更新はデプロイで反映される。
- `cache: 'no-store'` や `force-dynamic` は本当に必要な API ルートだけに限定し、可能なら `Cache-Control: s-maxage` で CDN キャッシュさせる（`/api/instagram` 参照）。
- ファーストビュー（ヒーロー）の要素を JS 依存のフェードイン（`FadeInSection`）で隠さない。LCP が JS 読み込み待ちになる。
- スクロール量などの高頻度イベントを state に入れない（ページ全体が再レンダリングされる）。ref で DOM を直接更新する。
- 画像は可能な限り `next/image` を使う。外部画像のホストは `next.config.js` の `remotePatterns` に追加する。
- クライアントコンポーネントは必要最小限に。インタラクションが不要な部分はサーバーコンポーネントにする。

### セキュリティ

- `/admin` はローカル専用（`LOCAL_ADMIN_ONLY=true` のときのみ表示）。**本番（Vercel）では `LOCAL_ADMIN_ONLY` を設定しない**。
- `/admin` の Basic 認証は `.env.local` の `BASIC_AUTH_USER` / `BASIC_AUTH_PASS` を使う。未設定だと誰も入れない（初期値なし）。
- 秘密情報は `NEXT_PUBLIC_` を付けない（付けるとブラウザに露出する）。
- `.env` / `.env.local` はコミットしない。必要な変数は `.env.example` に追記する。
- ユーザー入力をメール本文などに埋め込むときはエスケープする（`src/app/api/contact/route.js` の `esc` を参照）。

## 環境変数（Vercel の Project Settings で設定）

`.env.example` を参照。AWS の認証情報は `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` に設定すれば SDK が自動で読む（コードに渡さない）。
可能なら Vercel の OIDC 連携（https://vercel.com/docs/oidc/aws）で長期キーを使わない構成にする。

## Git

- 作業ブランチは `dev`。`main` へは PR 経由でマージする。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
