// 実行: npm test（Node >= 22.18 の型除去で src/proxy.ts を直接読み込む）
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// src/proxy.ts の `next/server`（拡張子なし）を Node の ESM でも解決できるようにする
registerHooks({
  resolve: (spec, ctx, next) => next(spec === 'next/server' ? 'next/server.js' : spec, ctx),
});
const { NextRequest } = await import('next/server.js');
const { proxy, config } = await import('../src/proxy.ts');

const req = (path, method = 'GET', headers = {}) =>
  new NextRequest(`http://localhost${path}`, { method, headers });
const basic = (u, p) => ({ authorization: `Basic ${btoa(`${u}:${p}`)}` });

test('本番: /admin と書き込み API は 404、GET は通す', () => {
  delete process.env.LOCAL_ADMIN_ONLY;
  assert.equal(proxy(req('/admin')).status, 404);
  assert.equal(proxy(req('/admin/new', 'GET', basic('admin', 'password'))).status, 404);
  for (const p of ['/api/post', '/api/posts/1', '/api/upload'])
    assert.equal(proxy(req(p, 'POST')).status, 404, p);
  assert.equal(proxy(req('/api/posts/1', 'DELETE')).status, 404);
  assert.equal(proxy(req('/api/post')).headers.get('x-middleware-next'), '1');
});

test('ローカル: /admin は Basic 認証必須', (t) => {
  const saved = { ...process.env };
  t.after(() => {
    for (const k of ['LOCAL_ADMIN_ONLY', 'BASIC_AUTH_USER', 'BASIC_AUTH_PASS']) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
  });
  process.env.LOCAL_ADMIN_ONLY = 'true';
  process.env.BASIC_AUTH_USER = 'u';
  process.env.BASIC_AUTH_PASS = 'p:q';
  const ok = (r) => assert.equal(r.headers.get('x-middleware-next'), '1');
  assert.equal(proxy(req('/admin')).status, 401);
  assert.equal(proxy(req('/admin', 'GET', basic('u', 'p'))).status, 401);
  assert.equal(proxy(req('/admin', 'GET', { authorization: 'Basic !!!' })).status, 401);
  ok(proxy(req('/admin', 'GET', basic('u', 'p:q')))); // パスワードに ':' を含められる
  ok(proxy(req('/api/post', 'POST')));
  // ID・パスワード未設定なら初期値（admin/password）では入れない
  delete process.env.BASIC_AUTH_USER;
  delete process.env.BASIC_AUTH_PASS;
  assert.equal(proxy(req('/admin', 'GET', basic('admin', 'password'))).status, 401);
});

test('matcher は保護対象をすべて含む', () => {
  assert.deepEqual(config.matcher, [
    '/admin/:path*',
    '/api/post/:path*',
    '/api/posts/:path*',
    '/api/upload/:path*',
  ]);
});
