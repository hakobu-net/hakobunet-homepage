// 使い方: npm start (別プロセス) の後に npm run check:routes。BASE で対象を変更可。
const BASE = process.env.BASE ?? 'http://localhost:3000';
const ORIGIN = 'https://www.hakobu-net.jp';

// Task 2〜7 は行を足すだけ
import { readFileSync } from 'node:fs';
const first = JSON.parse(
  readFileSync(new URL('../src/data/posts.json', import.meta.url), 'utf8'),
)[0];
const PAGES = [
  { path: '/', h1: '想いをカタチに' },
  { path: '/news', h1: 'こうかい にっし' },
  { path: `/news/${first.post_id}`, h1: first.title.slice(0, 10) },
  { path: '/service', h1: 'アイテムを ゲット' },
  { path: '/hakobunetlink', h1: 'はこぶねっとリンク' },
  { path: '/company', h1: '航海日誌' },
  { path: '/experience', h1: '代表の経歴' },
  { path: '/contact', h1: 'いっしょに しゅっこう' },
];
const REDIRECTS = [
  { from: '/newsevent', to: '/news' },
  { from: `/posts/${first.post_id}`, to: `/news/${first.post_id}` },
  { from: '/services', to: '/service' },
  { from: '/about', to: '/company' },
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
