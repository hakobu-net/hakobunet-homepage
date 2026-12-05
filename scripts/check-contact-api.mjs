// 使い方: npm start (別プロセス) の後に BASE=http://localhost:3005 node scripts/check-contact-api.mjs
// ローカルは SES 未設定のため、正常値は 500（400 でないこと）を期待する
const BASE = process.env.BASE ?? 'http://localhost:3000';
const ok = {
  inquiry_type: 'consult',
  name: 'テスト太郎',
  company: 'テスト株式会社',
  email: 'test@example.com',
  phone: '0973-00-0000',
  message: 'こんにちは',
};
const post = async (body, raw) => {
  try {
    const res = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: raw ?? JSON.stringify(body),
    });
    return res.status;
  } catch (e) {
    return `fetch 失敗 (${e.cause?.code ?? e.message})`;
  }
};

const cases = [
  ['(a) name 空', { ...ok, name: '' }, 400],
  ['(b) email 不正', { ...ok, email: 'abc' }, 400],
  ['(c) message 空', { ...ok, message: '' }, 400],
  ['(d) inquiry_type 未知', { ...ok, inquiry_type: 'x' }, 400],
  ['(f) name 101 文字', { ...ok, name: 'あ'.repeat(101) }, 400],
  ['(g) message 5001 文字', { ...ok, message: 'あ'.repeat(5001) }, 400],
  ['(h) 文字列でない name', { ...ok, name: { a: 1 } }, 400],
  ['(i) 非 JSON', null, 400, 'not json'],
  ['(e) 正常値（SES 未設定なら 500）', ok, 500],
];

const errors = [];
for (const [label, body, want, raw] of cases) {
  const got = await post(body, raw);
  const pass = want === 500 ? got === 500 || got === 200 : got === want;
  if (!pass) errors.push(`${label}: status ${got} (期待 ${want === 500 ? '200 か 500' : want})`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${cases.length} cases`);
