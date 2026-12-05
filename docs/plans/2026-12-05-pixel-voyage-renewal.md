# はこぶねっと HP リニューアル（案C ドットの冒険）Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

## 実行セッションが最初に読む前提

1. 見た目の正は `docs/design-reference/*.html`（レスポンシブ版。各ページの CSS 値・HTML 構造はここからそのまま移植する）。`MOCK/` は git 管理外でワークツリーに無いので参照しない。
2. 共通 CSS はグローバル（`src/app/pixel.css`）、ページ固有 CSS は各ページ隣の `*.module.css`。ワークツリー並行時に共有ファイルを触らないため。
3. URL は `/news` `/news/[id]` `/service` `/company` に変更。リダイレクトと sitemap は競合回避のため最後の Task 7 だけで触る。
4. ページ本文はサーバーコンポーネント。クライアントは「メニュー開閉・トップのスクロール連動・ニュース絞り込み・フォーム」だけ。
5. スクロール連動は ref で DOM 直接更新（state にしない）。ファーストビューは JS 無しで表示される。
6. テストフレームワークは無い。各タスクの合格条件は `npm run validate && npm run build`＋`scripts/check-routes.mjs`（Task 1 で作る）＋スクショ目視。
7. ブランチ: `dev` → 統合 `feature/pixel-renewal`。Task 1 を統合に入れた後、Task 2〜6 は各自 worktree / ブランチで並行し統合へマージ。Task 7, 8 は統合ブランチで。
8. お問い合わせにプライバシー同意欄は入れない（ユーザー決定）。トップの追加セクション順はユーザー承認済み。

**Goal:** 全公開ページを案C デザインに一新し、URL をモック名に揃える。

**Architecture:** Next.js 16 App Router。共通部品（ヘッダー・下層ヒーロー・CTA帯・フッター・方舟）を `src/components/site/` に置き、各ページはそれを組み合わせる。

**Tech Stack:** Next.js 16 / React 19 / TypeScript / Tailwind 3（既存。新規 CSS はプレーン CSS）/ next/font/google（DotGothic16, Noto Sans JP）

**Spec:** `docs/superpowers/specs/2026-12-05-pixel-voyage-renewal-design.md`

## Global Constraints

- トークン: `--sky:#BFE5F5 --sea:#2285B1 --sea2:#1A6E94 --ink:#10324A --gold:#F2C14E --red:#D9483B --pad:clamp(16px,4vw,80px)`、下層 body 背景 `#EAF5FB`
- ブレークポイント 1023px / 767px。トップ縦モード `(max-width:767px) and (orientation:portrait),(max-height:500px)`
- 新ページは `pageMetadata()`（`src/lib/metadata.ts`）で title / description / canonical
- 構造化データは `#organization` `#website` を参照し重複定義しない
- サーバーコンポーネントから `/api/*` を fetch しない。投稿は `src/lib/posts.ts`
- 内部リンクは `next/link`、画像は可能な限り `next/image`
- `prefers-reduced-motion: reduce` で全アニメーション停止、横スクロール禁止（`overflow-x:clip`）
- フッターの年は現在年（`new Date().getFullYear()`）
- 文言は design-reference と現行ページの文章を使い、新しい宣伝文を作らない

## Review Focus

- 767px ちょうど / 768px、iPad 横 1024×768、横向きスマホ（高さ ≤500px）でレイアウトが壊れない → Task 8 のスクショ幅に 767・768・844×390 を含める
- JS 無効でトップ 5 パネルの文章と h1 が HTML に出る → Task 2 の check で `curl` 本文に全パネル見出しが含まれることを確認
- ハンバーガーを開いたままページ遷移したら閉じる / Esc で閉じる → Task 1 の受け入れ条件
- 旧 URL（`/posts/<id>` `/services#ar-vr-development` 等）からの到達 → Task 7 の check-routes に含める
- お問い合わせで必須未入力・メール不正・HTML を含む入力 → Task 6 の API check（400 を返す、本文がエスケープされる）

---

## File Structure

```
src/app/pixel.css                     共通トークン・.box .pbtn .dot .h2 .tag .g2-4 .side .crumb、ヘッダー/ヒーロー/CTA/フッター CSS
src/components/site/SiteHeader.tsx    'use client' ロゴ＋ナビ＋ハンバーガー
src/components/site/SiteFooter.tsx    フッター
src/components/site/SubHero.tsx       下層ヒーロー（雲・山・海・方舟・パンくず・STAGE ボックス）
src/components/site/Ship.tsx          方舟 SVG＋歩くロボ
src/components/site/CtaBand.tsx       NEXT STAGE お問い合わせ帯
src/components/site/SectionTitle.tsx  .h2 見出し（金四角）
public/png/robot_strip.png            ロボのスプライト 960×140
scripts/check-routes.mjs              ルートの状態・h1・canonical・リダイレクト確認
src/app/page.tsx + src/components/home/*         トップ
src/app/news/{page.tsx,NewsList.tsx,news.module.css,[id]/page.tsx}
src/app/service/{page.tsx,service.module.css}, src/app/hakobunetlink/page.tsx
src/app/company/{page.tsx,company.module.css}, src/app/experience/page.tsx
src/app/contact/{page.tsx,ContactForm.tsx,contact.module.css}, src/app/api/contact/route.js
```

---

### Task 1: 共通基盤（統合ブランチ）

**区分:** normal
**ブランチ:** `dev` から `feature/pixel-renewal` を作成し、そこで作業

**Files:**

- Create: `src/app/pixel.css`, `src/components/site/{SiteHeader,SiteFooter,SubHero,Ship,CtaBand,SectionTitle}.tsx`, `public/png/robot_strip.png`（`docs/design-reference/robot_strip.png` をコピー）, `scripts/check-routes.mjs`
- Modify: `src/app/layout.js`（DotGothic16 追加、`pixel.css` import、`BackToTopButton` 削除）, `eslint.config.mjs` と `.prettierignore`（`MOCK/**` `docs/design-reference/**` を除外）, `package.json`（`"check:routes": "node scripts/check-routes.mjs"`）

**Interfaces:**

- Produces:
  - `SiteHeader(): JSX`（props なし。`usePathname()` で current 判定: `/news*`→ニュース, `/service*` `/hakobunetlink`→サービス, `/company*` `/experience`→会社紹介, `/contact`→お問い合わせ）
  - `SiteFooter(): JSX`
  - `SubHero(props: { stage: string; title: string; lead?: string; crumbs: { href?: string; label: string }[] }): JSX` — `<section class="hero" aria-label={stage}>`、h1 = title、`STAGE {stage}` 表示。crumbs の先頭は `{href:'/',label:'TOP'}` を呼び出し側が渡す
  - `Ship(props: { walking?: boolean; className?: string }): JSX` — 240×200 の方舟＋ロボ（`.robot` は `/png/robot_strip.png`）
  - `CtaBand(): JSX`（`/contact` へ）
  - `SectionTitle(props: { children: ReactNode; id?: string }): JSX` — `<h2 class="h2 dot">`
  - CSS クラス（グローバル）: `.dot .box .pbtn .h2 .tag .g2 .g3 .g4 .side .crumb .sub-main`（下層 main: max-width 1280, padding は design-reference の `main` の値）, `.sec`
  - フォント CSS 変数: `--font-dot`（DotGothic16）, 既存 `--font-noto-sans-jp`。`.dot { font-family: var(--font-dot), monospace }`
  - `scripts/check-routes.mjs`: `BASE`（env, 既定 `http://localhost:3000`）に対し、配列 `PAGES: {path, h1}[]` は 200・`<h1` に h1 文字列を含む・`rel="canonical"` が `https://www.hakobu-net.jp{path}`（`/` は末尾なし）であること、`REDIRECTS: {from, to}[]` は `redirect:'manual'` で 308 かつ `location` が `to` で終わること、を確認し、失敗があれば一覧を出して exit 1。Task 2〜7 は配列に行を足すだけ

- [ ] **Step 1:** `git checkout dev && git checkout -b feature/pixel-renewal`
- [ ] **Step 2:** `pixel.css` を design-reference の共通部分（各 html の `<style>` 先頭〜`.ft` まで。ページ固有部分は除く）から移植。`body` 背景はトップ以外 `#EAF5FB` なので `body` には付けず、`.sub-page` ラッパーに付ける（トップは `--sky`）
- [ ] **Step 3:** layout.js: `DotGothic16({ weight:'400', subsets:['latin'], display:'swap', variable:'--font-dot' })` を追加し `<html className>` に並べる。`BackToTopButton` の import と使用を削除（ファイル削除は Task 7）
- [ ] **Step 4:** 部品 6 つを作成。SiteHeader は `menuOpen` state、`pathname` 変化で閉じる、Esc キーで閉じる、ボタンの `aria-expanded` / `aria-label` を開閉で切替（design-reference のスクリプトと同じ文言）
- [ ] **Step 5:** check-routes.mjs を作成。この時点の PAGES は `[{path:'/', h1:'オーダーメイド×IT'}]`（現行トップ）、REDIRECTS は空
- [ ] **Step 6:** 確認: `npm run validate && npm run build && (npm start & sleep 5; npm run check:routes; kill %1)` → すべて成功
- [ ] **Step 7:** コミット `feat: add pixel design foundation (tokens, header, hero, footer)`

**受け入れ:** 既存ページはまだ旧デザインのままで壊れていない（部品は未使用）。

---

### Task 2: トップページ

**区分:** normal　**ブランチ:** `feature/pixel-top`（worktree、`feature/pixel-renewal` から）

**Files:**

- Modify: `src/app/page.tsx`（`HomeClient` をやめて新構成。JSON-LD は維持し、Service の url を `/service#…` に変更）
- Create: `src/components/home/Voyage.tsx`（server: 5 パネルの本文を出力し `VoyageController` で包む）, `src/components/home/VoyageController.tsx`（'use client'）, `src/components/home/home.module.css`, `src/components/home/HomeSections.tsx`（server: ニュース3件・導入事例・Instagram・おまけステージ）
- Modify: `scripts/check-routes.mjs`（`/` の h1 を `想いをカタチに` に）
- 触らない: `HomeClient.tsx`（削除は Task 7）

**Interfaces:**

- Consumes: Task 1 の SiteHeader / SiteFooter / Ship / CtaBand / SectionTitle、`listPosts()`、`webWorks`、既存 `YouTubeEmbed({videoId,title})`、`Instagram`（default export）、`RobotGame`（default export）
- Produces: `VoyageController(props: { children: ReactNode }): JSX` — `C-responsive.html` の `<script>` と同じ計算（progress / currentIndex / render / goTo / 左右キー / walking クラス）を useEffect 内で ref 経由に移植。パネルは `[data-name]` を持つ `article.pn` を子から querySelectorAll で取る

- [ ] **Step 1:** worktree 作成: `git worktree add ../hakobunet-wt-top -b feature/pixel-top feature/pixel-renewal`、その中で `npm ci`
- [ ] **Step 2:** `C-responsive.html` の構造と CSS（`.voy` 以下〜パネル用 CSS）を `home.module.css` と Voyage.tsx に移植。パネル文言は reference 通り。サービス 4 項目は `/service#custom-development` `#ar-vr-development` `#mobile-development` `#web-development` への Link。じっせきは `webWorks`（`next/image`, 外部リンク `target="_blank" rel="noopener noreferrer"`）。せんちょうのニュース 2 行は `listPosts()` 先頭 2 件（`YYYY/M/D タイトル`、先頭に `NEW!`）で、各行 `/news/{post_id}`（redirectUrl があればそれ）へのリンク
- [ ] **Step 3:** VoyageController 実装。スクロール/resize は rAF で間引き、state を使わず DOM を直接更新。アンマウントでリスナー解除
- [ ] **Step 4:** HomeSections: 順に「こうかい にっし」（最新3件カード `.g3`、画像 `next/image`、日付・カテゴリ表示名・タイトル、「▶ ニュース一覧へ」→`/news`）、「導入事例」（`.box` 内に YouTubeEmbed `9JLSGL7uzbg`）、「Instagram」（`.box` 内に Instagram）、「おまけステージ」（`.box` 内に RobotGame、見出し横に「← → で移動 / ↑ でジャンプ」の補足は RobotGame 既存表示に任せる）。その後 CtaBand。背景は `#EAF5FB`、余白は `.sub-main` と同じ
- [ ] **Step 5:** カテゴリ表示名の対応表 `CATEGORY_LABEL = { News:'お知らせ', Event:'イベント', Other:'その他' }` を `src/lib/posts.ts` に export として追加（Task 3 も使う）。他タスクと競合しないよう追加のみ
- [ ] **Step 6:** 確認: validate / build / check:routes。`curl -s localhost:3000 | grep -c 'アイテムを ゲット'` が 1 以上（JS 無しで本文が出る）
- [ ] **Step 7:** 1440 / 1024×768 / 768×1024 / 375×812 / 844×390 でスクショし `C-responsive.html` と比較（Chrome ツールか Playwright 不要の範囲で。差異があれば修正）
- [ ] **Step 8:** コミット `feat(home): pixel voyage top page`

---

### Task 3: ニュース一覧＋詳細

**区分:** normal　**ブランチ:** `feature/pixel-news`（worktree）

**Files:**

- Create: `src/app/news/page.tsx`, `src/app/news/NewsList.tsx`（'use client'）, `src/app/news/news.module.css`, `src/app/news/[id]/page.tsx`
- Delete: `src/app/newsevent/`（`git rm -r`）, `src/app/posts/`（`git mv src/app/posts/[id]/page.tsx src/app/news/[id]/page.tsx` で移して書き換え）
- Modify: `src/lib/posts.ts`（`CATEGORY_LABEL` が無ければ Task 2 と同じ定義で追加。マージ時に重複したら片方を残す）, `scripts/check-routes.mjs`
- 触らない: `NewsEventClient.tsx`（削除は Task 7）

**Interfaces:**

- Consumes: SubHero, SiteHeader, SiteFooter, CtaBand, `listPosts()`, `getPost(id)`, `CATEGORY_LABEL`
- Produces: `NewsList(props: { posts: PostSummary[] }): JSX`

- [ ] **Step 1:** worktree `../hakobunet-wt-news`
- [ ] **Step 2:** `/news/page.tsx`: metadata = `pageMetadata({ path:'/news', title:'ニュース | 合同会社はこぶねっと', description: 現 newsevent/layout.tsx の description, keywords: 同 })`。CollectionPage / BreadcrumbList JSON-LD を現 NewsEventClient から移し URL を `/news` に。SubHero `stage='ニュース' title='こうかい にっし' lead='はこぶねっとの最新のお知らせです。'`
- [ ] **Step 3:** NewsList: `news.html` の `.cats` `.nl` `.pg` を移植。カテゴリボタンは「すべて」＋データに存在するカテゴリ（表示名）。1 ページ 10 件、ページ番号ボタンはクライアント切替（`aria-current="page"`）。カテゴリ変更で 1 ページ目へ。全体の先頭 1 件に `NEW!`。リンクは redirectUrl があれば外部（新しいタブ）、無ければ `/news/{post_id}`。日付表示 `YYYY/M/D`
- [ ] **Step 4:** `/news/[id]/page.tsx`: 既存 posts 詳細のロジック（generateStaticParams / generateMetadata / Article・Breadcrumb JSON-LD / ReactMarkdown / YouTube / 画像）を維持し、URL を全て `/news/${id}` に、パンくずの一覧を `/news` に。見た目は SubHero（`stage='ニュース' title={post.title}`、crumbs TOP ▶ ニュース ▶ 記事）＋本文 `.box`（markdown の h1-h3 は `.dot`、リンク色 `--sea2`）＋「◀ ニュース一覧へ」`.pbtn`。`NavigationMenuWrapper` と旧 Footer の使用をやめる
- [ ] **Step 5:** check-routes に `{path:'/news',h1:'こうかい にっし'}` と posts.json 先頭の `post_id` で `{path:'/news/<id>', h1: その title の先頭 10 文字}` を追加
- [ ] **Step 6:** validate / build / check:routes、375・768・1440 でスクショし `news.html` と比較
- [ ] **Step 7:** コミット `feat(news): pixel news list and detail under /news`

---

### Task 4: サービス＋はこぶねっとリンク

**区分:** normal　**ブランチ:** `feature/pixel-service`（worktree）

**Files:**

- Create: `src/app/service/page.tsx`, `src/app/service/service.module.css`
- Delete: `src/app/services/`
- Modify: `src/app/hakobunetlink/page.tsx`（全面書き換え、server に）, `src/app/hakobunetlink/layout.tsx`（metadata は維持）, `scripts/check-routes.mjs`

**Interfaces:**

- Consumes: SubHero, SectionTitle, CtaBand, SiteHeader, SiteFooter, `webWorks`

- [ ] **Step 1:** worktree `../hakobunet-wt-service`
- [ ] **Step 2:** `/service`: metadata は現 `services/layout.tsx` の内容を path `/service` で。JSON-LD は現 services/page.jsx から移し `@id`/url を `/service#…` に。`service.html` を移植: SubHero（`stage='サービス' title='アイテムを ゲット！' lead='あなたの冒険に合わせて、必要な道具をそろえます。'`）、アイテム一覧 `.g2`（各 `.box.item` に `id` = `custom-development` / `ar-vr-development` / `mobile-development` / `web-development`）。`.more` の仮文は現 services/page.jsx の該当サービスの説明・技術・実績の文章に置き換える（料金は書かない）、ご依頼の流れ `.g4`（reference の文言）、実績 `.g3.wk`（webWorks、`next/image`、タグ「Web」、外部リンク新タブ、`creditUrl` があれば `description` をクレジット表記で小さく）、最後に「はこぶねっとリンク」導線 `.box`（現 hakobunetlink ヒーローの説明文 1 文＋「▶ くわしく見る」→`/hakobunetlink`）、CtaBand
- [ ] **Step 3:** `/hakobunetlink`: SubHero（`stage='サービス' title='はこぶねっとリンク'` lead は現ヒーローの文、crumbs TOP ▶ サービス(`/service`) ▶ はこぶねっとリンク）。現ページの各セクションを SectionTitle＋`.box` のグリッド（項目数 4→`.g4`、5→`.g3`、それ以外 `.g2`）に置き換え。文章はそのまま。最後のお問い合わせ CTA は CtaBand に置換、独自フッターは SiteFooter に置換
- [ ] **Step 4:** check-routes に `/service`（h1 `アイテムを ゲット`）、`/hakobunetlink`（h1 `はこぶねっとリンク`）
- [ ] **Step 5:** validate / build / check:routes、375・768・1440 スクショで `service.html` と比較
- [ ] **Step 6:** コミット `feat(service): pixel service and hakobunetlink pages`

---

### Task 5: 会社紹介＋代表経歴

**区分:** normal　**ブランチ:** `feature/pixel-company`（worktree）

**Files:**

- Create: `src/app/company/page.tsx`, `src/app/company/company.module.css`
- Delete: `src/app/about/`
- Modify: `src/app/experience/page.jsx` → `page.tsx`（server に書き換え）, `scripts/check-routes.mjs`

**Interfaces:**

- Consumes: SubHero, SectionTitle, CtaBand, SiteHeader, SiteFooter

- [ ] **Step 1:** worktree `../hakobunet-wt-company`
- [ ] **Step 2:** `/company`: metadata は現 `about/layout.tsx` を path `/company` で。AboutPage / Person / Breadcrumb JSON-LD を現 about/page.jsx から移し URL を `/company` に。`company.html` を移植: SubHero（`stage='会社紹介' title='はこぶねっとの航海日誌' lead='日田の港から、お客様の想いを運んでいます。'`）。「せんちょうから ひとこと」= 現 about の代表メッセージ・理念の文章、署名「代表　小山純市」、写真 `next/image /png/junichi_koyama.png`（alt「代表 小山純市」）、メッセージ下に「▶ 代表の経歴を見る」→`/experience`。現 about のその他セクション（理念・強み等）は `.g3` の `.box` で「ステータス」の前に追加。会社概要 dl: 会社名 合同会社はこぶねっと（Hakobunet LLC.）/ 所在地 〒877-0011 大分県日田市中城町6番30号 / 代表 小山純市（CEO & CTO）/ 設立 2024年11月29日 / 事業内容 オーダーメイド開発 ／ AR/VR 開発 ／ モバイルアプリ開発 ／ Webアプリ開発。アクセス: `.map` の中に `<iframe title="はこぶねっとの地図" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=大分県日田市中城町6番30号&output=embed">`（URL エンコード）を全面表示、右に住所＋お問い合わせボタン（最寄り行は出さない）。CtaBand
- [ ] **Step 3:** `/experience`: metadata は既存 layout を維持。SubHero（`stage='会社紹介' title='代表の経歴'`、crumbs TOP ▶ 会社紹介(`/company`) ▶ 代表の経歴）。現ページの各 section を SectionTitle＋`.box` に。文章そのまま。旧リンク `/services` `/about` は `/service` `/company` に
- [ ] **Step 4:** check-routes に `/company`（h1 `航海日誌`）、`/experience`（h1 `代表の経歴`）
- [ ] **Step 5:** validate / build / check:routes、スクショで `company.html` と比較
- [ ] **Step 6:** コミット `feat(company): pixel company and experience pages`

---

### Task 6: お問い合わせ＋API

**区分:** sensitive（外部入力をメール送信する信頼境界）　**ブランチ:** `feature/pixel-contact`（worktree）

**Files:**

- Modify: `src/app/contact/page.jsx` → `src/app/contact/page.tsx`（server）, Create `src/app/contact/ContactForm.tsx`（'use client'）, `src/app/contact/contact.module.css`, Modify `src/app/api/contact/route.js`, `scripts/check-routes.mjs`
- Create: `scripts/check-contact-api.mjs`

**Interfaces:**

- Consumes: SubHero, Ship, SiteHeader, SiteFooter
- Produces: API リクエスト JSON `{ inquiry_type: 'consult'|'estimate'|'media'|'other', name, company?, email, phone?, message }`。レスポンス: 成功 200 `{ success: true }`（既存の形を維持）、入力不正は 400 `{ success: false, error: string }`、送信失敗は 500

- [ ] **Step 1:** worktree `../hakobunet-wt-contact`
- [ ] **Step 2:** `scripts/check-contact-api.mjs` を先に書く（BASE は env）。ケース: (a) name 空 → 400、(b) email 不正 `abc` → 400、(c) message 空 → 400、(d) inquiry_type が未知の値 `x` → 400、(e) 正常値 → ローカルでは SES 未設定のため 500（400 でないこと）。失敗一覧を出して exit 1
- [ ] **Step 3:** 実行して (b)(d) が現状 400 にならず失敗することを確認
- [ ] **Step 4:** route.js: `inquiryTypeMap = { consult:'開発のご相談', estimate:'お見積り', media:'取材・講演', other:'その他' }`、`company` を受け取り件名/本文（text と HTML 両方）に含める（HTML は `esc`）。name / email / message 必須、`isEmail(email)` 必須、inquiry_type はマップのキーのみ許可。検証失敗は 400 で返す（現状の throw→500 をやめる）。各文字列に上限（name/company 100、phone 30、message 5000）を超えたら 400
- [ ] **Step 5:** check-contact-api を実行し全ケース成功
- [ ] **Step 6:** `/contact/page.tsx`（server）: metadata は既存 layout を維持、JSON-LD は現 page.jsx から移す。SubHero（`stage='お問い合わせ' title='いっしょに しゅっこう！' lead='まだ言葉になっていない想いも、まずは聞かせてください。'`）。`.side` の左に ContactForm、右に「お返事について」box（本文「内容を確認のうえ、メールでご連絡します。」）とロボ（1023px 以下非表示）。CtaBand は置かない
- [ ] **Step 7:** ContactForm: `contact.html` の `.steps .fm .kinds .field .lb .req` を移植。ステップ 1 入力 → 「▶ かくにん画面へ」でブラウザ必須チェック通過後ステップ 2（入力値の一覧と「◀ もどる」「▶ そうしんする」）→ 送信成功でステップ 3（完了メッセージ＋「▶ トップへ」）。`.steps` の `aria-current="step"` を切替。送信中はボタン無効。失敗時はフォーム上に `role="alert"` でエラー表示。ステップ切替時に見出しへフォーカス移動。プライバシー同意欄は作らない
- [ ] **Step 8:** check-routes に `/contact`（h1 `いっしょに しゅっこう`）。validate / build / check:routes / check-contact-api、375・1440 スクショで `contact.html` と比較、確認→戻る→確認→送信（エラー表示）を手で通す
- [ ] **Step 9:** コミット `feat(contact): pixel contact form with inquiry kinds and stricter API validation`

---

### Task 7: 統合（リダイレクト・sitemap・旧部品削除）

**区分:** normal（削除を含むが、対象は参照ゼロを grep で確認できる UI 部品のみ）　**ブランチ:** `feature/pixel-renewal`

**Files:**

- Modify: `next.config.js`（`redirects()`）, `src/app/sitemap.ts`, `tailwind.config.js`（使われなくなった `primary*` 色を削除。grep で残参照ゼロを確認してから）, `src/app/globals.css`（`sway` `fade-in` が未使用なら削除）, `scripts/check-routes.mjs`
- Delete: `src/components/{HomeClient.tsx,NewsEventClient.tsx,navigation-menu.tsx,NavigationMenuWrapper.tsx,Footer.tsx,fade-in-section.jsx,fade-in-section.d.ts,BackToTopButton.jsx}`, `public/svg/*` のうち未参照のもの

- [ ] **Step 1:** Task 2〜6 のブランチを順に `feature/pixel-renewal` へマージ（`git merge --no-ff`）。`src/lib/posts.ts` と `scripts/check-routes.mjs` の競合は両方の追加を残して解消。各マージ後に `npm run build`
- [ ] **Step 2:** redirects: `/newsevent`→`/news`、`/posts/:id`→`/news/:id`、`/services`→`/service`、`/about`→`/company`（すべて `permanent: true`）。check-routes の REDIRECTS に 4 件＋`/posts/<先頭id>`
- [ ] **Step 3:** sitemap の静的ページを `/`, `/news`, `/service`, `/company`, `/contact`, `/experience`, `/hakobunetlink`、動的を `/news/${post_id}` に
- [ ] **Step 4:** `grep -rnE "/newsevent|/posts/|/services|/about|hakobu-net.jp/(about|services)" src` が 0 件（`/api` 以外）。残れば直す
- [ ] **Step 5:** 旧部品を削除し、各ファイル名の grep が 0 件であること。Tailwind 色・globals.css の未使用分を削除
- [ ] **Step 6:** validate / build / check:routes（全 PAGES・REDIRECTS 成功）
- [ ] **Step 7:** コミット `chore: redirects, sitemap and remove legacy components`

---

### Task 8: 全体の見た目確認＋デザイン確認用アーティファクト

**区分:** normal　**ブランチ:** `feature/pixel-renewal`

**Files:**

- Create: スクショは scratchpad、アーティファクト HTML は scratchpad の `design-check/index.html`（リポジトリには入れない）

- [ ] **Step 1:** `npm run build && npm start` で、全 8 ページ × 幅 375×812 / 767×1024 / 768×1024 / 1024×768 / 1440×900 / 844×390 をスクショ（Chrome ツール。トップは 5 ステージ分スクロールした画面も）
- [ ] **Step 2:** design-reference と並べて差異（色・枠・余白・段組み・横スクロール・はみ出し）を列挙し修正、コミット `fix: visual polish after cross-device check`
- [ ] **Step 3:** artifact-design スキルを読み、スクショ（ページ×端末を切り替えるタブ、reference との並列表示）をまとめたデザイン確認ページを Artifact として公開し、URL をユーザーに渡す
- [ ] **Step 4:** `feature/pixel-renewal` → `dev` の PR を作成（本文末尾に Claude Code の署名行）
