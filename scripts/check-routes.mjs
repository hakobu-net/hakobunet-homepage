// 使い方: npm start (別プロセス) の後に npm run check:routes。BASE で対象を変更可。
const BASE = process.env.BASE ?? 'http://localhost:3000';
const ORIGIN = 'https://www.hakobu-net.jp';

// Task 2〜7 は行を足すだけ
const PAGES = [{ path: '/', h1: 'オーダーメイド×IT' }];
const REDIRECTS = [];

const errors = [];

for (const { path, h1 } of PAGES) {
  const res = await fetch(BASE + path);
  const html = await res.text();
  const canonical = ORIGIN + (path === '/' ? '' : path);
  if (res.status !== 200) errors.push(`${path}: status ${res.status}`);
  if (!new RegExp(`<h1[^>]*>[\\s\\S]*?${h1}`).test(html))
    errors.push(`${path}: <h1 に "${h1}" がない`);
  if (!html.includes(`rel="canonical" href="${canonical}"`))
    errors.push(`${path}: canonical が ${canonical} でない`);
}

for (const { from, to } of REDIRECTS) {
  const res = await fetch(BASE + from, { redirect: 'manual' });
  const loc = res.headers.get('location') ?? '';
  if (res.status !== 308) errors.push(`${from}: status ${res.status} (308 期待)`);
  if (!loc.endsWith(to)) errors.push(`${from}: location "${loc}" が ${to} で終わらない`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${PAGES.length} pages, ${REDIRECTS.length} redirects`);
