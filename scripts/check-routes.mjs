// 使い方: npm start (別プロセス) の後に npm run check:routes。BASE で対象を変更可。
const BASE = process.env.BASE ?? 'http://localhost:3000';
const ORIGIN = 'https://www.hakobu-net.jp';

// Task 2〜7 は行を足すだけ
import { readFileSync } from 'node:fs';
const posts = JSON.parse(readFileSync(new URL('../src/data/posts.json', import.meta.url), 'utf8'));
const first = posts[0];
// 本文に Markdown の "# " 見出しを含む記事（h1 が1つだけになるかの確認用）
const withH1 = posts.find((p) => /^# /m.test(p.description));
const PAGES = [
  { path: '/', h1: '想いをカタチに' },
  { path: '/news', h1: 'ニュース・お知らせ' },
  { path: `/news/${first.post_id}`, h1: first.title.slice(0, 10) },
  ...(withH1 ? [{ path: `/news/${withH1.post_id}`, h1: withH1.title.slice(0, 10) }] : []),
  { path: '/service', h1: 'サービス内容' },
  { path: '/service/custom-development', h1: 'オーダーメイド開発' },
  { path: '/service/ar-vr-development', h1: 'AR/VR 開発' },
  { path: '/service/mobile-development', h1: 'モバイルアプリ開発' },
  { path: '/service/web-development', h1: 'Webアプリ開発' },
  { path: '/hakobunetlink', h1: 'はこぶねっとリンク' },
  { path: '/hakobunetdesk', h1: 'はこぶねっとデスク' },
  { path: '/company', h1: '会社紹介' },
  { path: '/experience', h1: '代表の経歴' },
  { path: '/contact', h1: 'お問い合わせ' },
];
const REDIRECTS = [
  { from: '/newsevent', to: '/news' },
  { from: `/posts/${first.post_id}`, to: `/news/${first.post_id}` },
  { from: '/services', to: '/service' },
  { from: '/about', to: '/company' },
  // 旧ニュースURL（数字ID）→ スラッグ
  ...posts
    .filter((p) => p.legacy_id)
    .flatMap((p) => [
      { from: `/news/${p.legacy_id}`, to: `/news/${p.post_id}` },
      { from: `/posts/${p.legacy_id}`, to: `/news/${p.post_id}` },
    ]),
];

const errors = [];

const get = async (url, opts) => {
  try {
    return await fetch(url, opts);
  } catch (e) {
    errors.push(`${url}: fetch 失敗 (${e.cause?.code ?? e.message})`);
    return null;
  }
};

for (const { path, h1 } of PAGES) {
  const res = await get(BASE + path);
  if (!res) continue;
  const html = await res.text();
  const canonical = ORIGIN + (path === '/' ? '' : path);
  if (res.status !== 200) errors.push(`${path}: status ${res.status}`);
  // <h1> 要素内のみ。内側のタグを除いたテキストで比較
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const text = m ? m[1].replace(/<[^>]*>/g, '') : '';
  if (!text.includes(h1)) errors.push(`${path}: <h1> に "${h1}" がない (実際: "${text}")`);
  const h1Count = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1Count !== 1) errors.push(`${path}: <h1> が ${h1Count} 個 (1 個期待)`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (path.startsWith('/news/') && /(^|\s)#{1,6}\s|\*\*|\]\(|\\|(^|\s)&gt;\s/.test(desc))
    errors.push(`${path}: description に Markdown 記号が残っている ("${desc.slice(0, 40)}…")`);
  if (!html.includes(`rel="canonical" href="${canonical}"`))
    errors.push(`${path}: canonical が ${canonical} でない`);
}

for (const { from, to } of REDIRECTS) {
  const res = await get(BASE + from, { redirect: 'manual' });
  if (!res) continue;
  const loc = res.headers.get('location') ?? '';
  if (res.status !== 308) errors.push(`${from}: status ${res.status} (308 期待)`);
  if (!loc.endsWith(to)) errors.push(`${from}: location "${loc}" が ${to} で終わらない`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${PAGES.length} pages, ${REDIRECTS.length} redirects`);
