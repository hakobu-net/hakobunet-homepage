# はこぶねっと HP リニューアル（案C ドットの冒険）設計

## 意図

コーポレートサイト全体を、デザインモック「案C ドットの冒険」（ロボと方舟が進むドット絵ゲーム風）に一新する。
目的はこれまでと同じ **会社・サービスの紹介と問い合わせ獲得**。遊び心で印象に残しつつ、SEO・表示速度・アクセシビリティは落とさない（AGENTS.md の最優先事項）。

## デザインの出典（正）

| 用途                                     | 出典                                                                                                                                                                                                                                                                          |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| デザイン値（色・余白・枠・影・フォント） | `MOCK/案C */*.dc.html`（PC 1440px 固定の書き出し）                                                                                                                                                                                                                            |
| **レスポンシブ実装の正**                 | アーティファクト https://claude.ai/artifact/GcBU296dCdLntBzxAct41Y の `C-responsive.html` / `company.html` / `service.html` / `news.html` / `contact.html`。Artifact ツールの `read`（`path` 指定）で取得できる。MOCK と食い違う場合はこちらを優先                            |
| 画像                                     | ロゴ = 既存 `public/png/LOGO_LOGOTYPE_TAG_C.png`（MOCK と同一ファイル）。ロボのスプライト = `MOCK/案C ドットの冒険*/assets/6675bc7050cf38ac606584005daa6291.png`（960×140, 10コマ）を `public/png/robot_strip.png` として追加。実績画像 = 既存 `public/images/webworks/*.png` |

デザイントークン（アーティファクトの `:root`）: `--sky:#BFE5F5 --sea:#2285B1 --sea2:#1A6E94 --ink:#10324A --gold:#F2C14E --red:#D9483B --pad:clamp(16px,4vw,80px)`、下層背景 `#EAF5FB`。
フォント: 見出し・ナビ = DotGothic16、本文 = Noto Sans JP（どちらも `next/font/google`）。
ブレークポイント: 1023px（4列→2列、サイド組→1列）、767px（1列、ハンバーガーメニュー、下層ヒーローを縦積み）。
トップのみ「縦モード」判定 `(max-width:767px) and (orientation:portrait),(max-height:500px)`。

## ゴール

- 全公開ページを新デザインにする: トップ / ニュース一覧 / ニュース詳細 / サービス / 会社紹介 / お問い合わせ / 代表経歴 / はこぶねっとリンク
- URL をモックの名前に揃え、旧 URL から恒久リダイレクト（`permanent: true` = 308。検索エンジン上は 301 と同等）する
- スマホ・iPad（縦/横）・PC で自然に見える（アーティファクトの devices.html の 4 端末: 375×667, 375×812, 768×1024, 1024×768 ＋ 1440 幅）
- 完成後、実装画面のデザイン確認用アーティファクトを作る

## 非ゴール

- 投稿データの仕組み（`src/data/posts.json` 静的）は変えない
- 新規ページ（プライバシーポリシー等）は作らない
- 管理画面・CMS は作らない

## アンチゴール（動いても失敗）

- ファーストビュー（トップの「しゅっこう」パネル、下層ヒーロー）が JS 待ちで表示される（LCP 悪化）
- スクロール量を React state に入れてページ全体を再レンダリングする（ref / DOM 直接更新にする）
- 旧 URL が 404 になる、canonical / sitemap / 構造化データに旧 URL が残る
- `prefers-reduced-motion` で動きが止まらない
- 横スクロールが出る（`overflow-x:clip`）

## URL

| 新                           | 旧（恒久リダイレクト 308） | 元のファイル                                  |
| ---------------------------- | -------------------------- | --------------------------------------------- |
| `/`                          | —                          | `src/app/page.tsx` + `HomeClient.tsx`         |
| `/news`                      | `/newsevent`               | `src/app/newsevent/*` + `NewsEventClient.tsx` |
| `/news/[id]`                 | `/posts/:id`               | `src/app/posts/[id]/page.tsx`                 |
| `/service`                   | `/services`                | `src/app/services/*`                          |
| `/company`                   | `/about`                   | `src/app/about/*`                             |
| `/contact`                   | —                          | `src/app/contact/*`                           |
| `/experience`（変更なし）    | —                          | `src/app/experience/*`                        |
| `/hakobunetlink`（変更なし） | —                          | `src/app/hakobunetlink/*`                     |

リダイレクトは `next.config.js` の `redirects()`（`permanent: true`）。`/services#xxx` のハッシュはブラウザが引き継ぐので、サービスページの各項目に同じ `id`（`custom-development` `ar-vr-development` `mobile-development` `web-development`）を付ける。

## 共通部品（全ページで使う）

- **ヘッダー**: ロゴ＋タブ型ナビ（ニュース / サービス / 会社紹介 / お問い合わせ[金]）。現在ページは `aria-current="page"`。767px 以下はハンバーガー（48px、`aria-expanded` / `aria-controls`）でドロップダウン。開閉だけの小さなクライアントコンポーネント。現在ページ判定は `usePathname`（`/news/[id]` ではニュースを current）。
- **下層ヒーロー**: 空のグラデ・雲・ドットの山・海と波・方舟＋歩くロボ・パンくず・「STAGE ○○」ボックス（h1）。サーバーコンポーネント、アニメーションは CSS のみ。props: ページ名、h1、リード文、パンくず。
- **見出し h2**（金色の四角付き）、`.box`（白・4px 枠・6px ドロップシャドウ）、`.pbtn`（金ボタン）、`.tag`、グリッド `.g2 .g3 .g4 .side`。
- **NEXT STAGE お問い合わせ帯**（お問い合わせページ以外の下層とトップ下部）。
- **フッター**: 紺地、住所と ©（年は固定せず現在年）。
- 方舟＋ロボ（SVG とスプライト）は部品化してトップ・下層ヒーロー・お問い合わせ横で使う。
- `:focus-visible` は赤 3px の outline。

スタイルの書き方は builder に任せる（モック CSS をグローバル CSS に移植する方法でも、Tailwind 化でもよい）。条件はモックの値を忠実に再現すること、ページ固有の CSS が他ページに漏れないこと。

## ページ別

### トップ `/`

アーティファクト `C-responsive.html` の構成をそのまま実装する。

- 横モード（タブレット・PC）: 高さ 500svh のセクションに sticky のステージ。縦スクロール量で 5 パネル（しゅっこう / サービス / じっせき / せんちょう / ゴール）が横に進む。HUD（STAGE 1-n とハート数）、◀▶ ボタン、左右キー、雲・波・山・空/海グラデの連動、スクロール中だけロボが歩く。
- 縦モード（スマホ縦・横向きスマホ）: パネルを縦に積み、画面下に固定した海の上を方舟がスクロール量に応じて左→右に進む。HUD は sticky。
- パネル本文はサーバーで出力する（JS 無しでも全文が読める・クロールできる）。スクロール連動はクライアントコンポーネントが ref で DOM を直接更新する。
- h1 は「想いをカタチに、未来を運ぶ。」。
- 「じっせき」パネルは `src/data/webWorks.ts` の 3 件（外部リンク、新しいタブ）。
- 「せんちょう」パネルのニュース 2 行は `listPosts()` の最新 2 件から作る（NEW! は最新 1 件のみ）。
- 「サービス」パネルの各項目は `/service#<id>` へのリンクにする（モックはリンク無しだが導線として）。

航海セクションの下に、下層と同じ見た目の通常セクションを次の順で置く（ユーザー承認済み）:

1. **こうかい にっし**: 最新ニュース 3 件のカード（画像・日付・カテゴリ・タイトル）＋「▶ ニュース一覧へ」
2. **導入事例**: 既存 `YouTubeEmbed`（videoId `9JLSGL7uzbg`）を `.box` 枠に入れる。クリック後に読み込む作りは維持
3. **Instagram**: 既存 `Instagram.tsx` を新デザインの枠に入れる（`/api/instagram` は残す）
4. **おまけステージ**: 既存 `RobotGame` をドット調の枠に入れる。ファーストビューからは外す
5. NEXT STAGE お問い合わせ帯 → フッター

### ニュース `/news`

`news.html` の通り。カテゴリ絞り込みボタン（`aria-pressed`）、一覧は日付・カテゴリタグ・タイトル・▶ の行カード（767px 以下は 2 段）。

- カテゴリは posts.json の値を使い、表示名を対応させる: `News`→お知らせ、`Event`→イベント、`Other`→その他。ボタンは「すべて」＋データに存在するカテゴリ。
- 先頭 1 件に NEW!。
- `redirectUrl` がある投稿は外部リンク（新しいタブ）、無ければ `/news/[id]`。
- ページ送り: 1 ページ 10 件。今の 14 件なら 2 ページ。クエリ `?page=2` ではなくクライアント側で切り替えてよい（全件静的出力で SEO 上問題なし）。※ builder 判断で可。
- 既存の「タグ検索」機能は新デザインに無いので外す。

### ニュース詳細 `/news/[id]`（モック無し・新規デザイン）

下層ヒーロー（STAGE ニュース、h1 = 記事タイトル、パンくず TOP ▶ ニュース ▶ 記事）＋本文 `.box`。本文は既存どおり react-markdown、YouTube があれば埋め込み、画像。下に「◀ ニュース一覧へ」。`generateStaticParams` / `generateMetadata` / Article と BreadcrumbList の JSON-LD は維持し URL だけ新しくする。

### サービス `/service`

`service.html` の通り: アイテム一覧（4 サービス、2 列）、ご依頼の流れ（4 STAGE）、実績（3 件、タグ Web）。
「（くわしい説明・使用技術・料金の目安など）」の箇所は、現 `services/page.jsx` の説明文・技術・実績の記述で埋める。料金は書かない（今のサイトに無いため）。
最後に **はこぶねっとリンク** への導線ボックスを追加（`/hakobunetlink`）。
Service の JSON-LD は維持（URL を `/service#…` に更新）。

### 会社紹介 `/company`

`company.html` の通り: せんちょうから ひとこと（代表メッセージ＋写真）、会社概要（dl）、アクセス。

- 代表メッセージ・理念・強み等は現 `about/page.jsx` の文章を使う。
- 写真は `public/png/junichi_koyama.png`（`next/image`）。
- 会社概要: 会社名 / 所在地（〒877-0011 大分県日田市中城町6番30号）/ 代表 小山純市（CEO & CTO）/ 設立 2024年11月29日 / 事業内容。
- アクセス: Google マップは `loading="lazy"` の iframe で埋め込む（`https://www.google.com/maps?q=大分県日田市中城町6番30号&output=embed`）。最寄り情報は今のサイトに無いので行ごと出さない。
- 代表の欄に「▶ 代表の経歴を見る」（`/experience`）を追加。
- AboutPage / Person の JSON-LD は維持（URL を `/company` に更新）。

### 代表経歴 `/experience`（モック無し・新規デザイン）

下層ヒーロー（STAGE 会社紹介 / h1 代表の経歴、パンくず TOP ▶ 会社紹介 ▶ 代表の経歴）。現ページの各セクション（プロフィール・経験・スキル等）を h2＋`.box` で並べる。文章は変えない。

### はこぶねっとリンク `/hakobunetlink`（モック無し・新規デザイン）

下層ヒーロー（STAGE サービス / h1 はこぶねっとリンク、パンくず TOP ▶ サービス ▶ はこぶねっとリンク）。現ページの各セクション（特徴・機能・利用シーン・料金/導入等）を h2＋`.g2/.g4` の `.box` で並べる。文章は変えない。

### お問い合わせ `/contact`

`contact.html` の通り: 手順表示（1 にゅうりょく ▶ 2 かくにん ▶ 3 かんりょう、現在を `aria-current="step"`）、フォーム `.box`、右側に「お返事について」とロボ（1023px 以下は非表示）。

- 項目: ご用件（必須ラジオ: 開発のご相談 / お見積り / 取材・講演 / その他）、お名前（必須）、会社名・団体名、メールアドレス（必須）、電話番号、ご相談内容（必須）。
- **プライバシーポリシー同意欄は入れない**（ユーザー決定）。
- 確認画面 → 送信 → 完了画面の流れは現行を踏襲し、見た目を新デザインにする。
- API `src/app/api/contact/route.js`: `inquiry_type` の値を `consult` / `estimate` / `media` / `other`（表示名は上記）に変更し、`company` を受け取ってメール本文に含める（`esc` でエスケープ）。メールアドレス必須チェックをサーバー側にも追加。
- 「お返事について」の文言は「内容を確認のうえ、メールでご連絡します。」（モックの「3営業日以内」は仮文のため。設計者判断）。

## 横断で直すもの

- `src/app/sitemap.ts`: 新 URL（/news, /news/[id], /service, /company, /contact, /experience, /hakobunetlink）
- 構造化データ・canonical の旧 URL を全て新 URL に
- `pageMetadata()` を使って各ページに title / description / canonical
- 不要になる部品を削除: `navigation-menu.tsx` `NavigationMenuWrapper.tsx` `Footer.tsx`（旧）`HomeClient.tsx` `NewsEventClient.tsx` `fade-in-section.*` `BackToTopButton.jsx`（新デザインに無い）、Tailwind の `primary` 色等で使われなくなったもの
- `'use client'` のページ（about/services/contact/experience/hakobunetlink）は、インタラクションが無い部分をサーバーコンポーネントに戻す

## 進め方（ブランチ・並行）

- 統合ブランチ `feature/pixel-renewal` を `dev` から切る。
- まず共通部品（トークン・フォント・ヘッダー・フッター・下層ヒーロー・CTA帯・方舟部品・ロボ画像）を統合ブランチに入れる。
- その後、ページ群を git worktree で並行実装し、統合ブランチにマージする。影響範囲が重ならない単位でまとめる:
  - トップ
  - ニュース一覧＋ニュース詳細
  - サービス＋はこぶねっとリンク
  - 会社紹介＋代表経歴
  - お問い合わせ＋API
- リダイレクト・sitemap・旧部品の削除・旧 URL の掃除は、競合を避けるため全ページのマージ後に統合ブランチでまとめて行う。
- 最後に全端末サイズのスクリーンショットでモック/アーティファクトと見比べ、デザイン確認用アーティファクトを作る。統合ブランチ → `dev` へ PR。

## 検証

- `npm run validate && npm run build` が通る
- 各ページを 375 / 768 / 1024 / 1440 幅で表示し、アーティファクトと見比べる（横スクロール無し）
- 旧 URL 4 種が 308 で新 URL へ
- トップ: JS 無効でも全パネルの文章が読める。reduced-motion でアニメーション停止
- お問い合わせ: 確認→送信→完了まで（SES 未設定のローカルではエラー表示になることを確認）

## builder に任せること

- CSS の書き方（グローバル CSS 移植か Tailwind か）、コンポーネントの分割粒度
- ニュースのページ送りの実装方法
- 方舟・雲・山などの SVG の部品化の仕方
